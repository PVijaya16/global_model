sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
    "use strict";

    return UIComponent.extend("globalmodel.Component", {

        metadata: {
            manifest: "json"
        },

        init: function () {
            UIComponent.prototype.init.apply(this, arguments);

            var oData = {
                employees: [
                    { id: 1, name: "John", role: "Manager", salary: 50000 },
                    { id: 2, name: "Alice", role: "Developer", salary: 40000 },
                    { id: 3, name: "Bob", role: "Tester", salary: 35000 },
                    { id: 4, name: "David", role: "HR", salary: 30000 },
                    { id: 5, name: "Emma", role: "Designer", salary: 42000 },
                    { id: 6, name: "Liam", role: "Developer", salary: 41000 },
                    { id: 7, name: "Noah", role: "Tester", salary: 36000 },
                    { id: 8, name: "Olivia", role: "Manager", salary: 52000 },
                    { id: 9, name: "Ava", role: "HR", salary: 31000 },
                    { id: 10, name: "Sophia", role: "Developer", salary: 43000 },
                    { id: 11, name: "James", role: "Tester", salary: 34000 },
                    { id: 12, name: "Lucas", role: "Designer", salary: 39000 },
                    { id: 13, name: "Mia", role: "Manager", salary: 55000 },
                    { id: 14, name: "Ethan", role: "Developer", salary: 45000 },
                    { id: 15, name: "Harper", role: "HR", salary: 32000 },
                    { id: 16, name: "Logan", role: "Tester", salary: 33000 },
                    { id: 17, name: "Ella", role: "Designer", salary: 41000 },
                    { id: 18, name: "Daniel", role: "Developer", salary: 46000 },
                    { id: 19, name: "Grace", role: "Manager", salary: 60000 },
                    { id: 20, name: "Henry", role: "HR", salary: 35000 }
                ]
            };

            var oModel = new JSONModel(oData);

            // 🌍 Global Model
            this.setModel(oModel, "empModel");

            this.getRouter().initialize();
        }
    });
});