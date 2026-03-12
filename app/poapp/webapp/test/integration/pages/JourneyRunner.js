sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"poapp/poapp/test/integration/pages/PurchaseOrderSrvList",
	"poapp/poapp/test/integration/pages/PurchaseOrderSrvObjectPage",
	"poapp/poapp/test/integration/pages/PurchaseItemSrvObjectPage"
], function (JourneyRunner, PurchaseOrderSrvList, PurchaseOrderSrvObjectPage, PurchaseItemSrvObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('poapp/poapp') + '/test/flp.html#app-preview',
        pages: {
			onThePurchaseOrderSrvList: PurchaseOrderSrvList,
			onThePurchaseOrderSrvObjectPage: PurchaseOrderSrvObjectPage,
			onThePurchaseItemSrvObjectPage: PurchaseItemSrvObjectPage
        },
        async: true
    });

    return runner;
});

