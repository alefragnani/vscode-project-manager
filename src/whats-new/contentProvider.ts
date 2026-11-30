/*---------------------------------------------------------------------------------------------
*  Copyright (c) Alessandro Fragnani. All rights reserved.
*  Licensed under the GPLv3 License. See License.md in the project root for license information.
*--------------------------------------------------------------------------------------------*/

import { ChangeLogItem, ChangeLogKind, ContentProvider, Header, Image, IssueKind, SupportChannel, SocialMediaProvider } from "../../vscode-whats-new/src/ContentProvider";

export class ProjectManagerContentProvider implements ContentProvider {

    public provideHeader(logoUrl: string): Header {
        return <Header> {logo: <Image> {src: logoUrl, height: 50, width: 50}, 
            message: `<b>Project Manager</b> helps you to easily access your <b>projects</b>,
            no matter where they are located. <i>Don't miss those important projects anymore</i>.
            <br><br>You can define your own <b>Projects</b> (also called <b>Favorites</b>), or choose 
            for auto-detect <b>Git</b>, <b>Mercurial</b> or <b>SVN</b> repositories, <b>VSCode</b> 
            folders or <b>any</b> other folder.`};
    }

    public provideChangeLog(): ChangeLogItem[] {
        const changeLog: ChangeLogItem[] = [];

        changeLog.push({ kind: ChangeLogKind.VERSION, detail: { releaseNumber: "13.2.0", releaseDate: "November 2026" } });
        changeLog.push({ kind: ChangeLogKind.NEW, detail: { message: "Expose public extension API to save and list projects", id: 818, kind: IssueKind.Issue } });
        changeLog.push({ kind: ChangeLogKind.NEW, detail: { message: "Display Git branch in the Side Bar", id: 884, kind: IssueKind.PR, kudos: "@petternorman" } });
        changeLog.push({ kind: ChangeLogKind.NEW, detail: { message: "<b>az</b> translations", id: 975, kind: IssueKind.PR, kudos: "@jamalkamaladdin" } });
        changeLog.push({ kind: ChangeLogKind.NEW, detail: { message: "<b>zh-cn</b> README localization", id: 933, kind: IssueKind.PR, kudos: "@cxf2015" } });
        changeLog.push({ kind: ChangeLogKind.CHANGED, detail: { message: "Correct a README typo", id: 951, kind: IssueKind.PR, kudos: "@inmaso" } });
        changeLog.push({ kind: ChangeLogKind.FIXED, detail: { message: "Reserved characters in remote <code>rootPath</code> values", id: 952, kind: IssueKind.PR, kudos: "@guyua9" } });
        changeLog.push({ kind: ChangeLogKind.FIXED, detail: { message: "Remote SSH project matching by authority", id: 931, kind: IssueKind.PR, kudos: "@guyua9" } });
        changeLog.push({ kind: ChangeLogKind.FIXED, detail: { message: "Extension Host crash when no current project is set", id: 939, kind: IssueKind.PR, kudos: "@wahajahmed010" } });
        changeLog.push({ kind: ChangeLogKind.FIXED, detail: { message: "Extension Host crash when there is no current project", id: 956, kind: IssueKind.PR, kudos: "@1fanwang" } });
        changeLog.push({ kind: ChangeLogKind.FIXED, detail: { message: "Invalid JSON in the Ukrainian localization file", id: 985, kind: IssueKind.PR, kudos: "@samiashi" } });
        changeLog.push({ kind: ChangeLogKind.FIXED, detail: { message: "Invalid JSON in the Russian localization file", id: 982, kind: IssueKind.PR, kudos: "@feodor-ra" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: minimatch", id: 925, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: brace-expansion", id: 934, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: js-yaml", id: 941, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: fast-uri", id: 932, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: js-yaml", id: 963, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: fast-uri", id: 960, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: brace-expansion", id: 959, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: browserslist", id: 974, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: fast-uri", id: 973, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: brace-expansion", id: 989, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: serialize-javascript, mocha and terser-webpack-plugin", id: 987, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: js-yaml", id: 976, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: glob", id: 1000, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: serialize-javascript", id: 1001, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: minimatch", id: 1002, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: fast-uri", id: 995, kind: IssueKind.PR, kudos: "dependabot" } });

        changeLog.push({ kind: ChangeLogKind.VERSION, detail: { releaseNumber: "13.1.0", releaseDate: "March 2026" } });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Autodetect VS Code workspaces",
                id: 334,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Add Tags while saving projects",
                id: 551,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Collapsible Tags in Tags view",
                id: 867,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Hide projects without tags in Tags view",
                id: 874,
                kind: IssueKind.PR,
                kudos: "@AlanQtten"
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Support symlinks in auto-detection",
                id: 655,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Support glob patterns in <code>baseFolders</code> setting",
                id: 309,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Exclude Base Folder from auto-detected projects",
                id: 828,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.CHANGED,
            detail: {
                message: "Add keyboard navigation key binding to README",
                id: 839,
                kind: IssueKind.PR,
                kudos: "@zobweyt"
            }
        });
        changeLog.push({
            kind: ChangeLogKind.CHANGED,
            detail: {
                message: "Update translation/localization references",
                id: 854,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.FIXED,
            detail: {
                message: "Current project not highlighted in sidebar for paths using <code>~</code> or <code>$HOME</code>",
                id: 892,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.FIXED,
            detail: {
                message: "<code>baseFolders</code> setting not working with <code>~</code> in path",
                id: 663,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: js-yaml", id: 850, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: webpack", id: 895, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: minimatch", id: 900, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: cross-spawn", id: 904, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: minimatch", id: 906, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: flatted", id: 911, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: picomatch", id: 914, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Security Alert: brace-expansion", id: 915, kind: IssueKind.PR, kudos: "dependabot" } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Bump Node.js to v22", id: 910, kind: IssueKind.PR } });
        changeLog.push({ kind: ChangeLogKind.INTERNAL, detail: { message: "Bump <code>vscode-whats-new</code> to March 2026 release", id: 913, kind: IssueKind.PR } });

        changeLog.push({ kind: ChangeLogKind.VERSION, detail: { releaseNumber: "13.0.0", releaseDate: "November 2025" } });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Fully Open Source again",
                id: 498,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Highlight the current project in the Side Bar",
                id: 299,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Add localization support to Welcome Views",
                id: 938,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Support Modal Message for malformed <code>package.json</code> message",
                id: 531,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Supports <b>Profile</b> for projects",
                id: 281,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "<b>fr</b> translations",
                id: 735,
                kind: IssueKind.PR,
                kudos: "@damsfx"
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "<b>zh-tw</b> and <b>zh-cn</b> translations",
                id: 734,
                kind: IssueKind.PR,
                kudos: "@Chakyiu"
            }
        });
        changeLog.push({
            kind: ChangeLogKind.CHANGED,
            detail: {
                message: "Update documentation of <code>projectsLocation</code> setting",
                id: 764,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.CHANGED,
            detail: {
                message: "<b>ru</b> translations",
                id: 841,
                kind: IssueKind.PR
            }
        });
        changeLog.push({
            kind: ChangeLogKind.CHANGED,
            detail: {
                message: "<b>uk</b> translations",
                id: 842,
                kind: IssueKind.PR
            }
        });
        changeLog.push({
            kind: ChangeLogKind.CHANGED,
            detail: {
                message: "<b>zh-cn</b> translations",
                id: 771,
                kind: IssueKind.PR,
                kudos: "@Mister-Hope"
            }
        });
        changeLog.push({
            kind: ChangeLogKind.FIXED,
            detail: {
                message: "Favorites not shown while filtering by tags",
                id: 557,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.FIXED,
            detail: {
                message: "Respect <code>removeCurrentProjectFromList</code> setting no remotes",
                id: 381,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.FIXED,
            detail: {
                message: "Minor grammar issues",
                id: 795,
                kind: IssueKind.PR,
                kudos: "@dphelan"
            }
        });
        changeLog.push({
            kind: ChangeLogKind.FIXED,
            detail: {
                message: "Enum <code>confirmSwitchOnActiveWindow</code> description",
                id: 797,
                kind: IssueKind.PR,
                kudos: "@salim-b"
            }
        });
        changeLog.push({
            kind: ChangeLogKind.INTERNAL,
            detail: {
                message: "Security Alert: brace-expansion",
                id: 832,
                kind: IssueKind.PR,
                kudos: "dependabot"
            }
        });
        changeLog.push({
            kind: ChangeLogKind.INTERNAL,
            detail: {
                message: "Security Alert: serialize-javascript",
                id: 796,
                kind: IssueKind.PR,
                kudos: "dependabot"
            }
        });
        changeLog.push({
            kind: ChangeLogKind.INTERNAL,
            detail: {
                message: "Security Alert: webpack",
                id: 761,
                kind: IssueKind.PR,
                kudos: "dependabot"
            }
        });
        changeLog.push({
            kind: ChangeLogKind.INTERNAL,
            detail: {
                message: "Security Alert: braces",
                id: 746,
                kind: IssueKind.PR,
                kudos: "dependabot"
            }
        });


        changeLog.push({ kind: ChangeLogKind.VERSION, detail: { releaseNumber: "12.8.0", releaseDate: "March 2024" } });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Published to Open VSX",
                id: 458,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "Getting Started/Walkthrough",
                id: 517,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.NEW,
            detail: {
                message: "<b>cs</b> translations",
                id: 720,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.CHANGED,
            detail: {
                message: "Avoid What's New when using Gitpod",
                id: 724,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.CHANGED,
            detail: {
                message: "Avoid What's New when installing lower versions",
                id: 724,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.FIXED,
            detail: {
                message: "Activation fails when <b>baseFolders</b> contains symlinks",
                id: 657,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.FIXED,
            detail: {
                message: "Status Bar missing with project using relative path",
                id: 650,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.FIXED,
            detail: {
                message: "Trying to save project with no folder opened",
                id: 683,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.FIXED,
            detail: {
                message: "Extension activation with invalid json",
                id: 687,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.FIXED,
            detail: {
                message: "What's new broken on web",
                id: 677,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.INTERNAL,
            detail: {
                message: "Localization (l10n) support",
                id: 654,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.INTERNAL,
            detail: {
                message: "Support Implicit Activation Events API",
                id: 659,
                kind: IssueKind.Issue
            }
        });
        changeLog.push({
            kind: ChangeLogKind.INTERNAL,
            detail: {
                message: "Security Alert: word-wrap",
                id: 695,
                kind: IssueKind.PR,
                kudos: "dependabot"
            }
        });
        changeLog.push({
            kind: ChangeLogKind.INTERNAL,
            detail: {
                message: "Security Alert: webpack",
                id: 680,
                kind: IssueKind.PR,
                kudos: "dependabot"
            }
        });
        changeLog.push({
            kind: ChangeLogKind.INTERNAL,
            detail: {
                message: "Security Alert: terser",
                id: 624,
                kind: IssueKind.PR,
                kudos: "dependabot"
            }
        });

        return changeLog;
    }

    public provideSupportChannels(): SupportChannel[] {
        const supportChannels: SupportChannel[] = [];
        supportChannels.push({
            title: "Become a sponsor on GitHub",
            link: "https://www.github.com/sponsors/alefragnani",
            message: "Become a Sponsor"
        });
        supportChannels.push({
            title: "Donate via PayPal",
            link: "https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=EP57F3B6FXKTU&lc=US&item_name=Alessandro%20Fragnani&item_number=vscode%20extensions&currency_code=USD&bn=PP%2dDonationsBF%3abtn_donate_SM%2egif%3aNonHosted",
            message: "Donate via PayPal"
        });
        return supportChannels;
    }
}

export class ProjectManagerSocialMediaProvider implements SocialMediaProvider {
    public provideSocialMedias() {
        return [{
            title: "Follow me on Twitter",
            link: "https://www.twitter.com/alefragnani"
        }];
    }
}