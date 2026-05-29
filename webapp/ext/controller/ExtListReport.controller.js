sap.ui.define(['sap/ui/core/mvc/ControllerExtension',
	    "sap/suite/ui/generic/template/extensionAPI/extensionAPI"
], function (ControllerExtension, ExtensionAPI) {
	'use strict';

	return ControllerExtension.extend('gc.agr.aafc.mm.eqauditmanage.ext.controller.ExtListReport', {
		// this section allows to extend lifecycle hooks or hooks provided by Fiori elements
		override: {
			/**
             * Called when a controller is instantiated and its View controls (if available) are already created.
             * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
             * @memberOf gc.agr.aafc.mm.eqauditmanage.ext.controller.ExtListReport
             */
			onInit: function (oEvent) {
				// you can access the Fiori elements extensionAPI via this.base.getExtensionAPI
//    this.base.templateBaseExtension.getExtensionAPI().attachPageDataLoaded(onPageDataLoaded);

// 				var oView = this.getView();
// 				this.base.getExtensionAPI().then(function (oExtensionAPI) {
// 					oExtensionAPI.attachPageDataLoaded(function (event) {
// 						// Your code here
// 					});
// 				});

				// this.base.getExtensionAPI().attachPageDataLoaded(function(oEvent) {
				// 	var oModel = oEvent.context.getModel();
				// 	// Use model here
				// }.bind(this));

				// var oModel = this.base.getExtensionAPI().getModel();
				// //var oModel = extensionAPI().getModel();
				// this.getView().byId("fe::table::ZQMM_C_Audit_HeaderList::LineItem").getParent().attachBeforeRebindTable(function(oEvent) {
				// 	log.console("beforeRebind");
				// }.bind(this));
				//"gc.agr.aafc.mm.eqauditmanage::ZQMM_C_Audit_HeaderList"
			},

			onAfterRendering: function (oEvent) {
debugger;				
				var oModel = this.base.getExtensionAPI().getModel();
				const sTableName = "gc.agr.aafc.mm.eqauditmanage::ZQMM_C_Audit_HeaderList--fe::table::ZQMM_C_Audit_Header::LineItem";
				// //"gc.agr.aafc.mm.eqauditmanage::ZQMM_C_Audit_HeaderList--fe::table::ZQMM_C_Audit_Header::LineItem";
				// this.getView().byId(sTableName).getParent().attachBeforeRebindTable(function(oEvent) {
				//  	log.console("beforeRebind");
				// }.bind(this));
			},

		},  // Override



		onStartNewAudit: function(oEvent) {
			console.log("onCreateNewAudit");
			const sTableName = "gc.agr.aafc.mm.eqauditmanage::ZQMM_C_Audit_HeaderList--fe::table::ZQMM_C_Audit_Header::LineItem";
			const oTable = this.getView().byId(sTableName);
			if (oTable){
				let aObjects = oTable.getSelectedContexts();
				if (aObjects.length > 0){
					let oFirstObject = oTable.getSelectedContexts()[0].getObject();
					console.log(oFirstObject);

    // // 1. Get the current binding context
    // var oContext = oEvent.getSource().getBindingContext();
    // // 2. Get the extension API
    // var oExtensionAPI = this.getView().getParent().getParent().extensionAPI;
    
    // // 3. Call the action
    // // "ActionName" is defined in behavior definition
    // oExtensionAPI.invokeAction("EntitySet/ActionName", {
    //     contexts: oContext,
    //     model: oContext.getModel(),
	// 	parameters: aObjects,
    //     label: "Executing Action..." // Optional label
    // }).then(function(oResponse) {
    //     // Success handling
    // }).catch(function(oError) {
    //     // Error handling
    // });

				}
			}
		},
		onStartNewAuditTable: async function() {
			console.log("onStartNewAuditTable");

debugger;
// Getting service URL
var model = this.base.getExtensionAPI().getModel();
var url = model.sServiceUrl;

// Making a GET call to fetch CSRF Token
var getTokenResp = await fetch( url, { method: "GET", headers: { "X-CSRF-Token": "Fetch", Accept: "application/json" },credentials: "same-origin"  });
var token = getTokenResp.headers.get("x-csrf-token");	

// Calling Custom action by making a POST call
var createAction = url + "ZQMM_C_Audit_Header/SAP__self.CreateAudit";
const oContextBinding = model.bindContext("/ZQMM_C_Audit_Header/SAP__self.CreateAudit");
const oContext = oContextBinding.getBoundContext();
try {
	const oEditFlow = this.base.getExtensionAPI().getEditFlow();
	await oEditFlow.invokeAction(createAction, {
		contexts: oContext
	});
} catch(oError){
	debugger;
}

const uploadResp = await fetch(createAction, {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json",
                            Accept: "application/json",
                            "X-CSRF-Token": token
                        },
                        credentials: "same-origin"
                    });
console.log("Calling a custom action of RAP Bobj using Controller ext"); 
		}  
	});
});
