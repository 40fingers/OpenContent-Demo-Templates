const smallConfig = {
    toolbar: [
        {
            name: "basicstyles",
            groups: ["basicstyles", "cleanup"],
            items: [
                "Bold",
                "Italic",
                "Underline",
                "Strike",
                "Subscript",
                "Superscript",
                "-",
                "RemoveFormat",
            ],
        },
        { name: "styles", items: ["Format"] },
        {
            name: "paragraph",
            groups: ["list", "indent", "blocks", "align"],
            items: [
                "NumberedList",
                "BulletedList",
                "-",
                "Outdent",
                "Indent",
                "-",
                "JustifyLeft",
                "JustifyCenter",
                "JustifyRight",
                "JustifyBlock",
            ],
        },
        { name: "links", items: ["Link", "Unlink"] },

        {
            name: "document",
            groups: ["mode", "document", "doctools"],
            items: ["Maximize", "Source"],
        },
    ],
    // Set the most common block elements.
    format_tags: "p;h1;h2;h3;h4;pre",
    // Simplify the dialog windows.
    removeDialogTabs: "image:advanced;link:advanced",
    // Remove one plugin.
    removePlugins: "elementspath",
    //extraPlugins: "dnnpages",
    //autoGrow_onStartup : true,
    //autoGrow_minHeight : 100,
    //autoGrow_maxHeight : 300,
    height: 150,
    //skin : 'flat',
    customConfig: "",
    stylesSet: [],
};

const mediumConfig = {
    toolbar: [
        {
            name: "basicstyles",
            groups: ["basicstyles", "cleanup"],
            items: [
                "Bold",
                "Italic",
                "Underline",
                "Strike",
                "Subscript",
                "Superscript",
                "-",
                "RemoveFormat",
            ],
        },
        { name: "styles", items: ["Styles", "Format"] },
        {
            name: "paragraph",
            groups: ["list", "indent", "blocks", "align"],
            items: [
                "NumberedList",
                "BulletedList",
                "-",
                "Outdent",
                "Indent",
                "-",
                "JustifyLeft",
                "JustifyCenter",
                "JustifyRight",
                "JustifyBlock",
            ],
        },
        { name: "links", items: ["Link", "Unlink", "Anchor"] },
        { name: "insert", items: ["Table", "Smiley", "SpecialChar", "Iframe"] },
        {
            name: "document",
            groups: ["mode", "document", "doctools"],
            items: ["Maximize", "ShowBlocks", "Source"],
        },
    ],
    // Set the most common block elements.
    format_tags: "p;h2;h3;h4;h5;pre;div",

    //http://docs.ckeditor.com/#!/guide/dev_allowed_content_rules
    extraAllowedContent: "table tr th td caption[*](*);" + "div span(*);",
    //'a[!href](*);'
    //'img[!src,alt,width,height](*);' +
    //'h1 h2 h3 p blockquote strong em(*);' +
    // Simplify the dialog windows.
    removeDialogTabs: "image:advanced;link:advanced",
    // Remove one plugin.
    removePlugins: "elementspath",
    //extraPlugins: "dnnpages",
    //autoGrow_onStartup : true,
    //autoGrow_minHeight : 100,
    //autoGrow_maxHeight : 300,
    height: 150,
    //skin : 'flat',
    customConfig: "",
    stylesSet: [],
};

const largeConfig = {
    toolbar: [
        {
            name: "clipboard",
            items: [
                "Cut",
                "Copy",
                "Paste",
                "PasteText",
                "PasteFromWord",
                "-",
                "Undo",
                "Redo",
            ],
        },
        {
            name: "editing",
            items: [
                "Find",
                "Replace",
                "-",
                "SelectAll",
                "-",
                "SpellChecker",
                "Scayt",
            ],
        },
        {
            name: "insert",
            items: [
                "EasyImageUpload",
                "Table",
                "HorizontalRule",
                "Smiley",
                "SpecialChar",
                "PageBreak",
                "Iframe",
            ],
        },
        "/",
        {
            name: "basicstyles",
            items: [
                "Bold",
                "Italic",
                "Underline",
                "Strike",
                "Subscript",
                "Superscript",
                "-",
                "RemoveFormat",
            ],
        },
        {
            name: "paragraph",
            items: [
                "NumberedList",
                "BulletedList",
                "-",
                "Outdent",
                "Indent",
                "-",
                "Blockquote",
                "CreateDiv",
                "-",
                "JustifyLeft",
                "JustifyCenter",
                "JustifyRight",
                "JustifyBlock",
                "-",
                "BidiLtr",
                "BidiRtl",
            ],
        },
        { name: "links", items: ["Link", "Unlink", "Anchor"] },

        "/",
        { name: "styles", items: ["Styles", "Format", "Font", "FontSize"] },
        { name: "colors", items: ["TextColor", "BGColor"] },
        {
            name: "tools",
            items: ["Maximize", "ShowBlocks", "-", "About", "-", "Source"],
        },
    ],
    // Set the most common block elements.
    format_tags: "p;h1;h2;h3;pre;div",
    //http://docs.ckeditor.com/#!/api/CKEDITOR.config-cfg-allowedContent
    allowedContentRules: true,
    // Simplify the dialog windows.
    removeDialogTabs: "image:advanced;link:advanced",
    // Remove one plugin.
    removePlugins: "elementspath,image",
    //extraPlugins: "dnnpages",
    //autoGrow_onStartup : true,
    //autoGrow_minHeight : 100,
    //autoGrow_maxHeight : 300,
    height: 150,
    //skin : 'flat',
    customConfig: "",
    stylesSet: [],
    //easyimage_toolbar :['EasyImageAlignLeft', 'EasyImageAlignCenter', 'EasyImageAlignRight']
};

const configCustom = { small: smallConfig, medium: mediumConfig, large: largeConfig };

var ckeditor = window.Lama.getFieldComponent('ckeditor');

window.Lama.registerFieldComponent("ckeditor1", {

    name: "ckeditor1",
    extends: ckeditor,

    computed: {
        editorConfig() {
            const config = configCustom[this.options.configset] || configCustom.small;
            // Built-in configsets disable CKEditor's "version not secure" banner; do the same here
            return Object.assign({ versionCheck: false }, config);
        }
    },

    builder: {
        // schema & options for builder (this merged with schema & options of extends field)
        props() {
            return {
                schema: {
                    type: "object",
                    properties: {
                        configset: {
                            title: "Config set",
                            type: "string",
                            enum: ["small", "medium", "large"]
                        }
                    }
                },
                options: {
                    fields: {
                        configset: {
                            type: "select",
                            optionLabels: ["Small", "Medium", "Large"]
                        }
                    }
                }
            };
        },
        // transform builder data to schema & options
        fromBuilder(field) {
            return {
                schema: {
                    title: field.label,
                    type: "string",
                    required: field.required
                },
                options: {
                    type: "ckeditor1",
                    configset: field.configset,
                    local: field.local
                }
            };
        },
        toBuilder(def) {
            return {
                label: def.schema.title,
                required: def.schema.required,
                fieldType: "ckeditor1",
                configset: def.options.configset,
                local: def.options.local
            };
        }
    }
});



