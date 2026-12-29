/*---------------------------------------------------------------------------------------------
*  Copyright (c) Alessandro Fragnani. All rights reserved.
*  Licensed under the GPLv3 License. See License.md in the project root for license information.
*--------------------------------------------------------------------------------------------*/

import { StatusBarAlignment, StatusBarItem, Uri, window, workspace } from "vscode";
import { Locators } from "../autodetect/locators";
import { ProjectStorage } from "../storage/storage";
import { codicons } from "vscode-ext-codicons";
import { isRemoteUri } from "../utils/remote";
import { getCodiconFromUri } from "../utils/icons";
import { Project } from "../core/project";

let statusItem: StatusBarItem | undefined;

function getCurrentWorkspaceUri(): Uri | undefined {
    // multi-root - decide to use the "first folder" as the original "rootPath"
    if (workspace.workspaceFile) {
        return workspace.workspaceFile;
    }
    if (workspace.workspaceFolders && workspace.workspaceFolders.length > 0) {
        return workspace.workspaceFolders[ 0 ].uri;
    }
    return undefined;
}

export function findCurrentProject(projectStorage: ProjectStorage, locators: Locators): Project | undefined {
    const workspace0 = getCurrentWorkspaceUri();
    const currentProjectPath = workspace0 ? workspace0.fsPath : undefined;

    if (!workspace0 || !currentProjectPath) { return undefined; }

    if (isRemoteUri(workspace0)) {
        return projectStorage.existsRemoteWithRootPath(workspace0);
    }

    let foundProject: Project | undefined = projectStorage.existsWithRootPath(currentProjectPath, true);
    if (!foundProject) {
        foundProject = locators.vscLocator.existsWithRootPath(currentProjectPath);
    }
    if (!foundProject) {
        foundProject = locators.gitLocator.existsWithRootPath(currentProjectPath);
    }
    if (!foundProject) {
        foundProject = locators.mercurialLocator.existsWithRootPath(currentProjectPath);
    }
    if (!foundProject) {
        foundProject = locators.svnLocator.existsWithRootPath(currentProjectPath);
    }
    if (!foundProject) {
        foundProject = locators.anyLocator.existsWithRootPath(currentProjectPath);
    }
    return foundProject;
}

export function showStatusBar(projectStorage: ProjectStorage, locators: Locators, projectName?: string): Project | undefined {

    const showStatusConfig = workspace.getConfiguration("projectManager").get("showProjectNameInStatusBar");

    const workspace0 = getCurrentWorkspaceUri();
    const currentProjectPath = workspace0 ? workspace0.fsPath : undefined;

    if (!workspace0 || !currentProjectPath) { return undefined; }

    // if we have a projectName, we don't need to search.
    if (projectName) {
        if (!showStatusConfig) {
            if (statusItem) { statusItem.hide(); }
            return undefined;
        }
        ensureStatusBarItem(workspace0, currentProjectPath);
        statusItem!.text += projectName;
        statusItem!.show();
        return undefined;
    }

    // Always resolve the current project so callers (e.g. sidebar decoration)
    // know which project is open even when showProjectNameInStatusBar is disabled.
    const foundProject = findCurrentProject(projectStorage, locators);
    if (foundProject) {
        if (showStatusConfig) {
            ensureStatusBarItem(workspace0, currentProjectPath);
            statusItem!.text += foundProject.name;
            statusItem!.show();
        } else if (statusItem) {
            statusItem.hide();
        }
        return foundProject;
    }
    return undefined;
}

function ensureStatusBarItem(workspace0: Uri, currentProjectPath: string): void {
    if (!statusItem) {
        statusItem = window.createStatusBarItem("projectManager.statusBar", StatusBarAlignment.Left);
        statusItem.name = "Project Manager";
    }
    statusItem.text = getCodiconFromUri(workspace0) + " ";
    statusItem.tooltip = currentProjectPath;

    const openInNewWindow: boolean = workspace.getConfiguration("projectManager").get("openInNewWindowWhenClickingInStatusBar", false);
    if (openInNewWindow) {
        statusItem.command = "projectManager.listProjectsNewWindow";
    } else {
        statusItem.command = "projectManager.listProjects";
    }
}

export function updateStatusBar(oldName: string, oldPath: string, newName: string): void {
    if (!statusItem) { return; }
    if (statusItem.text === codicons.file_directory + " " + oldName && statusItem.tooltip === oldPath) {
        statusItem.text = codicons.file_directory + " " + newName;
    }
}
