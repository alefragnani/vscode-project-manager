## اكتشاف مستودعات Git تلقائيًا

ما عليك سوى تحديد الإعداد `baseFolders` بالمجلدات التي توجد فيها مشاريعك، وسيعرض لك الامتداد جميع مشاريع Git الموجودة فيها. إذا أردت تجاهل أي مجلد فرعي، يمكنك ذلك باستخدام أنماط `glob`

```json
    "projectManager.git.baseFolders": [
        "c:\\Projects\\code",
        "d:\\MoreProjects\\code-testing",
        "$home\\personal-coding"
    ]
```

```json
    "projectManager.git.ignoredFolders": [
        "node_modules", 
        "out", 
        "typings", 
        "test",
        "fork*"
    ],
```
