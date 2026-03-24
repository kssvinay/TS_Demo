// import Controller from "sap/fe/core/PageController";
import ODataListBinding from "sap/ui/model/odata/v4/ODataListBinding";
import Base from "../utils/Base.controller";
// import 'ztypescriptdemo/'
import { Formatter } from "../utils/Formatter";
import { BasePerson, PeopleResponse, Person } from "./Main.interface";
import Context from "sap/ui/model/Context";
import MessageBox from "sap/m/MessageBox";
import SearchField, { SearchField$SearchEvent } from "sap/m/SearchField";
import List from "sap/m/List";
import FilterOperator from "sap/ui/model/FilterOperator";
import Filter from "sap/ui/model/Filter";
import MessageToast from "sap/m/MessageToast";
import Model from "sap/ui/model/Model";
import Table from "sap/m/Table";
import ODataModel from "sap/ui/model/odata/v4/ODataModel";


/**
 * @namespace ztypescriptdemo.ext.view
*/
export default class Main extends Base {

    public Formatter = Formatter;
    // public model:Model;

    /**
     * Called when a controller is instantiated and its View controls (if available) are already created.
     * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
     * @memberOf ztypescriptdemo.ext.view.Main
     */
    public onInit(): void {
        super.onInit(); // needs to be called to properly initialize the page controller

        const me:BasePerson = {
            UserName: "vinay123",
            FirstName: "Vinay",
            LastName: "Kedari",
        }


        const person: Person = {
            ...me,

            // MiddleName: null,
            Gender: "Male",
            // Age: 25,

            Emails: ["vinay@gmail.com"],

            FavoriteFeature: "UI5",
            Features: ["UI5", "BTP"],

            AddressInfo: [
                {
                    Address: "Street 1",
                    City: {
                        Name: "Hyderabad",
                        CountryRegion: "India",
                        Region: "Telangana"
                    }
                }
            ],

            HomeAddress: null
        };
        console.log(person);
    }

    /**
     * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
     * (NOT before the first rendering! onInit() is used for that one!).
     * @memberOf ztypescriptdemo.ext.view.Main
    */
    // public  onBeforeRendering(): void {
    //
    //  }

    /**
     * Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
     * This hook is the same one that SAPUI5 controls get after being rendered.
     * @memberOf ztypescriptdemo.ext.view.Main
    */
    public onAfterRendering(): void {
        this.readPeople();
    }

    /**
     * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
     * @memberOf ztypescriptdemo.ext.view.Main
     */
    // public onExit(): void {
    //
    //  }

    async readPeople(): Promise<PeopleResponse> {

        const oView = this.getView()!;
        const model = oView.getModel();
        // const model = this.getExtensionAPI().getModel() as ODataModel;

        // UI5 returns a generic Model type, but since we know we are using OData V4, we typecast it to ODataModel to access OData-specific APIs like bindList.

        // const oTable = this.byId("L_People") as Table
        // oTable.getSelectedItem()

        if (!model) {
            MessageBox.alert("Model is Undefined");
            return [];
        }

        const listBinding = model.bindList("/People") as ODataListBinding;

        const contexts = await listBinding.requestContexts();

        const people: PeopleResponse = contexts.map(
            (ctx) => ctx.getObject() as Person
        );

        MessageToast.show("Refreshed");
        console.log("People:", people);

        return people;
    }

    async onRefresh() {
        return await this.readPeople();
    }

    public onSearch(event: SearchField$SearchEvent): void {
        // public onSearch(event: Event<{query:string, suggestionItem: string}>): void {
        const query = event.getParameter("query");

        const list = this.byId("L_People") as List;
        const binding = list.getBinding("items")! as ODataListBinding;

        const filter = new Filter("FirstName", FilterOperator.Contains, query);
        binding.filter([filter]);
    }



}