/*---------------------------------------------------------------------------------------------
*  Copyright (c) Alessandro Fragnani. All rights reserved.
*  Licensed under the GPLv3 License. See License.md in the project root for license information.
*--------------------------------------------------------------------------------------------*/

import * as assert from "assert";
import * as os from "os";
import * as path from "path";
import { ConfigurationTarget, EventEmitter, extensions, commands, QuickInputButton, QuickPickItem, window, workspace } from "vscode";
import { ProjectManagerPublicApi } from "../../../api/api";

// Stands in for the real QuickPick, because its buttons can't be pressed from a test
class FakeQuickPick {
    public buttons: QuickInputButton[] = [];
    public items: QuickPickItem[] = [];
    public selectedItems: QuickPickItem[] = [];

    public readonly accept = new EventEmitter<void>();
    public readonly pressButton = new EventEmitter<QuickInputButton>();
    public readonly onDidAccept = this.accept.event;
    public readonly onDidTriggerButton = this.pressButton.event;
    public readonly onDidHide = new EventEmitter<void>().event;

    private shown = new EventEmitter<void>();
    public readonly nextShow = () => new Promise<void>(resolve => this.shown.event(() => resolve()));

    public show() { this.shown.fire(); }
    public hide() { /* nothing to hide */ }
    public dispose() { /* nothing to dispose */ }
}

suite("Edit Tags Tests", function() {

    // updating the user settings can take longer than the default of 2 seconds
    this.timeout(30000);

    const windowApi = window as unknown as { createQuickPick: unknown, showInputBox: unknown };
    const { createQuickPick, showInputBox } = windowApi;
    const getTagsSetting = () => workspace.getConfiguration("projectManager").inspect<string[]>("tags").globalValue;

    let api: ProjectManagerPublicApi;
    let quickPick: FakeQuickPick;
    let name: string;
    let rootPath: string;
    let originalTagsSetting: string[];

    setup(async () => {
        api = await extensions.getExtension("alefragnani.project-manager").activate();
        originalTagsSetting = getTagsSetting();
        quickPick = new FakeQuickPick();
        windowApi.createQuickPick = () => quickPick;

        // unique, because the projects saved by a previous run are still there
        name = `Edit Tags test ${Date.now()}`;
        rootPath = path.join(os.tmpdir(), name);
        await api.saveProject(name, rootPath, [ "existing" ]);
    });

    teardown(async () => {
        windowApi.createQuickPick = createQuickPick;
        windowApi.showInputBox = showInputBox;
        await workspace.getConfiguration("projectManager").update("tags", originalTagsSetting, ConfigurationTarget.Global);
    });

    test("should add new tags, more than once, while editing the tags of a project", async () => {
        let shown = quickPick.nextShow();
        const editing = commands.executeCommand("_projectManager.editTags", { command: { arguments: [ rootPath, name ] } });
        await shown;

        assert.deepStrictEqual(quickPick.buttons.map(button => button.tooltip), [ "Add new tags" ]);

        for (const newTag of [ "first", "second" ]) {
            windowApi.showInputBox = async () => newTag;
            shown = quickPick.nextShow();
            quickPick.pressButton.fire(quickPick.buttons[ 0 ]);
            await shown;
        }

        quickPick.accept.fire();
        await editing;

        const project = (await api.getFavoriteProjects()).find(favorite => favorite.name === name);
        assert.deepStrictEqual([ ...project.tags ].sort(), [ "existing", "first", "second" ]);

        const tagsSetting = getTagsSetting();
        assert.ok(tagsSetting.includes("first"), `"first" is missing from ${tagsSetting}`);
        assert.ok(tagsSetting.includes("second"), `"second" is missing from ${tagsSetting}`);
    });
});
