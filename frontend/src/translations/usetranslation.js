import { useLanguage } from "../context/useLanguage";


import forgotPassword from "./forgotpassword";
import users from "./Users";
import roles from "./Roles";
import invitations from "./invitation";
import acceptInvitation from "./acceptinvitations";
import adminLogin from "./adminlogin";
import resetPassword from "./resetpassword";
import dashboard from "./dashboard";
import publicLayout from "./publiclayout";
import layout from "./layout";
import about from "./about";
import availableProperties from "./available-properties";
import findProperty from "./findproperty";
import propertyDetails from "./propertydetails";
import propertyRequest from "./propertyrequest";
import sellProperty from "./sellproperty";
import errors from "./errors";
import landingSettings from "./landing";
import governorates from "./governrates";
import properties from "./properties";
import request from "./request"
import home from "./home";
const translations = {
    en: {
        
        users: users.en,
        roles: roles.en,
        invitations: invitations.en,
        acceptInvitation: acceptInvitation.en,
        adminLogin: adminLogin.en,
        forgotPassword:forgotPassword.en,
        resetPassword: resetPassword.en,
        dashboard: dashboard.en,
        publicLayout: publicLayout.en,
        layout: layout.en,
        about: about.en,
        availableProperties: availableProperties.en,
        findProperty: findProperty.en,
        propertyDetails: propertyDetails.en,
        propertyRequest: propertyRequest.en,
        sellProperty: sellProperty.en,
        errors: errors.en,
        landingSettings: landingSettings.en,
        governorates: governorates.en,
        properties:properties.en,
        request: request.en,
        home: home.en,

    },

    ar: {
        users: users.ar,
        roles: roles.ar,
        invitations: invitations.ar,
        acceptInvitation: acceptInvitation.ar,
        adminLogin: adminLogin.ar,
        forgotPassword:forgotPassword.ar,
        resetPassword:resetPassword.ar,
        dashboard: dashboard.ar,
        publicLayout: publicLayout.ar,
        layout: layout.ar,
        about: about.ar,
        availableProperties: availableProperties.ar,
        findProperty: findProperty.ar,
        propertyDetails: propertyDetails.ar,
        propertyRequest: propertyDetails.ar,
        sellProperty: sellProperty.ar,
        errors: errors.ar,
        landingSettings: landingSettings.ar,
        governorates: governorates.ar,
        properties:properties.ar,
        request: request.ar,
        home:home.ar,

    },
};


export function useTranslation() {
    const { language } = useLanguage();

    const currentTranslations =
        translations[language];


    function t(path, variables = {}) {
        let value = path
            .split(".")
            .reduce(
                (result, key) =>
                    result?.[key],
                currentTranslations
            );


        if (
            value === undefined ||
            value === null
        ) {
            return path;
        }


        if (typeof value !== "string") {
            return value;
        }


        Object.entries(variables).forEach(
            ([key, replacement]) => {
                value = value.replace(
                    `{${key}}`,
                    replacement
                );
            }
        );


        return value;
    }


    return {
        t,
        language,
    };
}