// import Controller from "sap/fe/core/PageController";
// import ODataModel from "sap/ui/model/odata/v4/ODataModel";
// import { PeopleResponse, Person } from "./Main.interface";
// import { List$ItemClickEvent } from "sap/ui/webc/main/List";
// import Context from "sap/ui/model/odata/v4/Context";

// /**
//  * @namespace ztypescriptdemo.ext.view
//  */
// export default class Main extends Controller {

//     /**
//      * Called when a controller is instantiated and its View controls (if available) are already created.
//      * Can be used to modify the View before it is displayed, to bind event handlers and do other one-time initialization.
//      * @memberOf ztypescriptdemo.ext.view.Main
//      */
//     // public onInit(): void {
//     //     super.onInit(); // needs to be called to properly initialize the page controller
//     //}

//     /**
//      * Similar to onAfterRendering, but this hook is invoked before the controller's View is re-rendered
//      * (NOT before the first rendering! onInit() is used for that one!).
//      * @memberOf ztypescriptdemo.ext.view.Main
//      */
//     // public  onBeforeRendering(): void {
//     //
//     //  }

//     /**
//      * Called when the View has been rendered (so its HTML is part of the document). Post-rendering manipulations of the HTML could be done here.
//      * This hook is the same one that SAPUI5 controls get after being rendered.
//      * @memberOf ztypescriptdemo.ext.view.Main
//      */
//     // public  onAfterRendering(): void {
//     //
//     //  }

//     /**
//      * Called when the Controller is destroyed. Use this one to free resources and finalize activities.
//      * @memberOf ztypescriptdemo.ext.view.Main
//      */
//     // public onExit(): void {
//     //
//     //  }

// //   private getModel(): ODataModel | undefined {
// //     // if(!this.getView()){
// //     //     console.log("View is Undefined");
// //     //     return
// //     // }
// //     // return this.getView().getModel() as ODataModel;

// //     let oView = this.getView();
// //     if(!oView){
// //         console.log("oView is undefined");
// //         return;
// //     }
// //     oView.getModel() as ODataModel;
// //   }


//   // =========================
//   // READ (GET ALL PEOPLE)
//   // =========================


//   async readPeople(): Promise<PeopleResponse> {

//     const model = this.getView()!.getModel()!;

//     const listBinding = model.bindList("/People");

//     const contexts: Context[] = await listBinding.getContexts();

//     const people: PeopleResponse = contexts.map(
//       (ctx) => ctx.getObject() as Person
//     );

//     console.log("People:", people);

//     return people;
//   }

//   // =========================
//   // 🟢 CREATE
//   // =========================

//   /**
//    * ✅ Covered by You
//    * 🟢 Level: Beginner
//    * 🔥 Using Interface for payload
//    */
//   async createPerson(): Promise<void> {

//     const model = this.getView()!.getModel()!;

//     const newPerson: Person = {
//       UserName: "vinay123",
//       FirstName: "Vinay",
//       LastName: "Kumar",
//       Gender: "Male"
//     };

//     const listBinding = model.bindList("/People");

//     const context = listBinding.create(newPerson);

//     await context.created();

//     console.log("Created:", newPerson);
//   }

//   // =========================
//   // 🟡 UPDATE
//   // =========================

//   /**
//    * ✅ Suggested enhancement
//    * 🟡 Level: Intermediate
//    * Concept: Partial<T>
//    */
//   async updatePerson(): Promise<void> {

//     const model = this.getView()!.getModel()!;

//     const updates: Partial<Person> = {
//       FirstName: "Updated Name"
//     };

//     const context = model.bindContext("/People('vinay123')");

//     await context.requestObject();

//     Object.entries(updates).forEach(([key, value]) => {
//       context.setProperty(key, value);
//     });

//     console.log("Updated:", updates);
//   }

//   // =========================
//   // 🟡 DELETE
//   // =========================

//   /**
//    * ✅ Covered conceptually by You
//    * 🟡 Level: Intermediate
//    * 🔥 Indexed Access Type used
//    */
//   async deletePerson(userName: Person["UserName"]): Promise<void> {

//     const model = this.getView()!.getModel()!;

//     const context = model.bindContext(`/People('${userName}')`);

//     await context.delete();

//     console.log("Deleted:", userName);
//   }

//   // =========================
//   // 🟡 READ SINGLE
//   // =========================

//   /**
//    * ✅ Suggested
//    * 🟡 Level: Intermediate
//    */
//   async getPerson(userName: string): Promise<Person> {

//     const model = this.getView()!.getModel()!;

//     const context = model.bindContext(`/People('${userName}')`);

//     const data = await context.requestObject();

//     console.log("Single Person:", data);

//     return data as Person;
//   }

//   // =========================
//   // 🟡 EVENT HANDLING
//   // =========================

//   /**
//    * ✅ Suggested
//    * 🟡 Level: Intermediate
//    * Concept: Typed Event
//    */
//   onItemPress(event: List$ItemClickEvent): void {

//     const item = event.getSource();

//     const context = item.getBindingContext();

//     const data = context?.getObject();

//     console.log("Clicked:", data);
//   }


// }