import Controller from "sap/fe/core/PageController";

/**
 * @namespace ztypescriptdemo.ext.utils
 */
export default class Base extends Controller {

    // important to use this, as call sequence : main(oninit) > (oninit) > pagecontroller(oninit)
    public onInit(): void {
        super.onInit(); // needs to be called to properly initialize the page controller
    }

    /**
     * fnReUsable
     */
    public fnReUsable():void {
        console.log("ReUsable Logic")
    }

}