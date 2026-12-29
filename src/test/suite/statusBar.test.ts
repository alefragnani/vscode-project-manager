/*---------------------------------------------------------------------------------------------
*  Copyright (c) Alessandro Fragnani. All rights reserved.
*  Licensed under the GPLv3 License. See License.md in the project root for license information.
*--------------------------------------------------------------------------------------------*/

import * as assert from "assert";
import { workspace } from "vscode";
import { createProject } from "../../core/project";
import { showStatusBar, updateStatusBar } from "../../statusbar/statusBar";
import { ProjectStorage } from "../../storage/storage";
import { Locators } from "../../autodetect/locators";

suite("StatusBar Tests", () => {

    test("should return current project when showProjectNameInStatusBar is disabled", async () => {
        const config = workspace.getConfiguration("projectManager");
        const previous = config.get<boolean>("showProjectNameInStatusBar");
        await config.update("showProjectNameInStatusBar", false, true);

        try {
            const workspace0 = workspace.workspaceFile ?? workspace.workspaceFolders?.[0]?.uri;
            if (!workspace0) {
                return;
            }
            const expected = createProject("current-proj", workspace0.fsPath);
            const fakeStorage = {
                existsRemoteWithRootPath: () => expected,
                existsWithRootPath: () => expected,
            } as unknown as ProjectStorage;
            const fakeLocators = {
                vscLocator: { existsWithRootPath: () => undefined },
                gitLocator: { existsWithRootPath: () => undefined },
                mercurialLocator: { existsWithRootPath: () => undefined },
                svnLocator: { existsWithRootPath: () => undefined },
                anyLocator: { existsWithRootPath: () => undefined },
            } as unknown as Locators;

            const result = showStatusBar(fakeStorage, fakeLocators);
            assert.strictEqual(result, expected);
        } finally {
            await config.update("showProjectNameInStatusBar", previous, true);
        }
    });

    test("updateStatusBar should not throw when status bar item was never created", () => {
        assert.doesNotThrow(() => updateStatusBar("old", "/path/old", "new"));
    });
});
