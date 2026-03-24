import { Person } from "../view/Main.interface";

export class Formatter {

    /**
     * Combine first, middle, and last name
     * @param first Person's first name
     * @param middle Person's middle name (optional)
     * @param last Person's last name
     * @returns Full name
     */
    static fullName(
        first: Person["FirstName"],
        middle: Person["MiddleName"],
        last: Person["LastName"]
    ): string {
        if (middle) {
            return `${first} ${middle} ${last}`;
        }
        return `${first} ${last}`;
    }

    /**
     * Use gender typed from Person interface
     */
    static prefixGender(gender: Person["Gender"]): string {
        // gender: "Male" | "Female" | string
        switch (gender) {
            case "Male": return "Mr.";
            case "Female": return "Ms.";
            default: return "";
        }
    }

    static genderIcon(gender: Person["Gender"]) {
        const map: Record<string, string> = {
            Male: "sap-icon://male",
            Female: "sap-icon://female"
        };
        return map[gender] || "sap-icon://person-placeholder";
    }



    // 2 types 
    // static methods and instance methods
    // static methods - no need to create instance for the class
    // instance methods  - need to create instance for the class
    // Memory usage : SMs are Shared across class whereas IMs gets its own copy for each instance.
    // In UI5, formatters in XML must be static because XML binding doesn’t create a class instance — it calls the method directly from the class.
    // Cannot access this instance members inside static methods
    // No this.prefixGender, only Formatter.prefixGender
}