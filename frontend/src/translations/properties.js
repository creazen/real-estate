const properties = {
    en: {
        list: {
            title: "Properties",
            description: "Manage all properties in the system.",

            addProperty: "Add Property",

            id: "ID",
            propertyType: "Type",
            governorate: "Governorate",
            location: "Location",
            area: "Area",
            askingPrice: "Asking Price",
            statusLabel: "Status",
            created: "Created",
            actions: "Actions",

            loading: "Loading properties...",
            empty: "No properties found.",

            edit: "Edit",
            delete: "Delete",
            deleting: "Deleting...",

            confirmDelete:
                "Are you sure you want to delete property #{id}.",

            units: {
                squareMeter: "m²",
                egp: "EGP",
            },

            status: {
                available: "Available",
                sold: "Sold",
                hidden: "Hidden",
            },

            propertyTypes: {
                apartment: "Apartment",
                villa: "Villa",
                land: "Land",
                commercial: "Commercial",
                other: "Other",
            },

            errors: {
                loadProperties: "Failed to load properties.",
                deleteProperty: "Failed to delete property.",
            },
        },
        create: {
            properties: "Properties",

            title: "Add New Property",

            description:
                "Add the property information and make it available on your public website.",

            backToProperties:
                "Back to Properties",

            propertyInformation:
                "Property Information",

            propertyInformationDescription:
                "Basic information about the property.",

            propertyType:
                "Property Type",

            selectPropertyType:
                "Select property type",

            apartment:
                "Apartment",

            villa:
                "Villa",

            land:
                "Land",

            commercial:
                "Commercial",

            other:
                "Other",

            governorate:
                "Governorate",

            loadingGovernorates:
                "Loading governorates...",

            selectGovernorate:
                "Select governorate",

            location:
                "Location",

            locationPlaceholder:
                "e.g. New Cairo, Fifth Settlement",

            area:
                "Area",

            areaPlaceholder:
                "Enter area",

            askingPrice:
                "Asking Price",

            askingPricePlaceholder:
                "Enter asking price",

            egp:
                "EGP",

            squareMeter:
                "m²",

            status:
                "Status",

            available:
                "Available",

            sold:
                "Sold",

            hidden:
                "Hidden",

            descriptionSection:
                "Description",

            descriptionSectionDescription:
                "Give customers useful information about this property.",

            propertyDescription:
                "Property Description",

            propertyDescriptionPlaceholder:
                "Describe the property, its condition, location, features, and anything important for potential buyers.",

            propertyImages:
                "Property Images",

            propertyImagesDescription:
                "Add up to 10 images of the property.",

            addPropertyImages:
                "Add Property Images",

            imageUploadDescription:
                "Upload clear images that show the property from different angles.",

            chooseImages:
                "Choose Images",

            cancel:
                "Cancel",

            createProperty:
                "Create Property",

            creatingProperty:
                "Creating Property...",

            errors: {
                loadGovernorates:
                    "Failed to load governorates.",

                maximumImages:
                    "You can upload a maximum of 10 images.",

                propertyTypeRequired:
                    "Please select a property type.",

                governorateRequired:
                    "Please select a governorate.",

                locationRequired:
                    "Please enter the property location.",

                areaRequired:
                    "Please enter the property area.",

                askingPriceRequired:
                    "Please enter the asking price.",

                descriptionRequired:
                    "Please enter a property description.",

                createProperty:
                    "Failed to create property.",
            },
        },

        details: {
                    loading: "Loading property...",
                    title: "Property Details",
                    description: "View complete information about this property.",

                    editProperty: "Edit Property",
                    back: "Back",
                    backToProperties: "Back to Properties",

                    propertyInformation: "Property Information",
                    propertyInformationDescription:
                        "Basic information about the property.",

                    propertyId: "Property ID",
                    propertyType: "Property Type",
                    governorate: "Governorate",
                    location: "Location",
                    area: "Area",
                    askingPrice: "Asking Price",
                    created: "Created",
                    lastUpdated: "Last Updated",

                    descriptionSection: "Description",
                    descriptionSectionDescription:
                        "Property description and additional information.",

                    noDescription: "No description available.",

                    images: "Images",
                    imagesDescription: "Images attached to this property.",
                    imageCount: "Images",
                    noImages: "No images available.",

                    edit: "Edit",

                    status: {
                        available: "Available",
                        sold: "Sold",
                        hidden: "Hidden",
                    },

                    propertyTypes: {
                        apartment: "Apartment",
                        villa: "Villa",
                        land: "Land",
                        commercial: "Commercial",
                        other: "Other",
                    },

                    units: {
                        squareMeter: "m²",
                        egp: "EGP",
                    },

                    errors: {
                        loadProperty: "Failed to load property.",
                    },
                },

        edit: {
            loading: "Loading property...",
            backToProperties: "Back to Properties",
            title: "Edit Property",
            description: "Update information for property #{id}.",
            cancel: "Cancel",

            propertyInformation: "Property Information",
            propertyInformationDescription:
                "Update the basic information of this property.",

            propertyType: "Property Type",
            selectPropertyType: "Select property type",

            governorate: "Governorate",
            selectGovernorate: "Select governorate",

            location: "Location",
            locationPlaceholder: "Enter property location",

            area: "Area",
            areaPlaceholder: "120",

            askingPrice: "Asking Price",
            askingPricePlaceholder: "0.00",

            status: "Status",

            descriptionSection: "Description",
            descriptionSectionDescription:
                "Update the property description.",

            propertyDescription: "Description",
            propertyDescriptionPlaceholder:
                "Enter property description",

            saving: "Saving Changes...",
            saveChanges: "Save Changes",

            success: "Property updated successfully.",

            errors: {
                loadProperty: "Failed to load property.",
                invalidGovernorate: "Please select a valid governorate.",
                updateProperty: "Failed to update property.",
            },
        },

        delete: {
            // Property Delete translations
        },
    },


    ar: {
        

        list: {
            title: "العقارات",
            description: "إدارة جميع العقارات في النظام.",

            addProperty: "إضافة عقار",

            id: "الرقم",
            propertyType: "النوع",
            governorate: "المحافظة",
            location: "الموقع",
            area: "المساحة",
            askingPrice: "السعر المطلوب",
            statusLabel: "الحالة",
            created: "تاريخ الإنشاء",
            actions: "الإجراءات",

            loading: "جاري تحميل العقارات...",
            empty: "لا توجد عقارات.",

            edit: "تعديل",
            delete: "حذف",
            deleting: "جاري الحذف...",

            confirmDelete:
                "هل أنت متأكد أنك تريد حذف العقار رقم #{id}؟",

            units: {
                squareMeter: "م²",
                egp: "جنيه مصري",
            },

            status: {
                available: "متاح",
                sold: "تم البيع",
                hidden: "مخفي",
            },

            propertyTypes: {
                apartment: "شقة",
                villa: "فيلا",
                land: "أرض",
                commercial: "تجاري",
                other: "أخرى",
            },

            errors: {
                loadProperties: "فشل تحميل العقارات.",
                deleteProperty: "فشل حذف العقار.",
            },
        },

        create: {
            properties:
                "العقارات",
            title:
                "إضافة عقار جديد",

            description:
                "أضف بيانات العقار واجعله متاحًا على الموقع العام.",

            backToProperties:
                "العودة إلى العقارات",

            propertyInformation:
                "معلومات العقار",

            propertyInformationDescription:
                "المعلومات الأساسية الخاصة بالعقار.",

            propertyType:
                "نوع العقار",

            selectPropertyType:
                "اختر نوع العقار",

            apartment:
                "شقة",

            villa:
                "فيلا",

            land:
                "أرض",

            commercial:
                "تجاري",

            other:
                "أخرى",

            governorate:
                "المحافظة",

            loadingGovernorates:
                "جاري تحميل المحافظات...",

            selectGovernorate:
                "اختر المحافظة",

            location:
                "الموقع",

            locationPlaceholder:
                "مثال: القاهرة الجديدة، التجمع الخامس",

            area:
                "المساحة",

            areaPlaceholder:
                "أدخل المساحة",

            askingPrice:
                "السعر المطلوب",

            askingPricePlaceholder:
                "أدخل السعر المطلوب",

            egp:
                "جنيه",

            squareMeter:
                "م²",

            status:
                "الحالة",

            available:
                "متاح",

            sold:
                "تم البيع",

            hidden:
                "مخفي",

            descriptionSection:
                "الوصف",

            descriptionSectionDescription:
                "أضف معلومات مفيدة للعملاء عن هذا العقار.",

            propertyDescription:
                "وصف العقار",

            propertyDescriptionPlaceholder:
                "صف العقار وحالته وموقعه ومميزاته وأي معلومات مهمة للمشترين المحتملين.",

            propertyImages:
                "صور العقار",

            propertyImagesDescription:
                "أضف ما يصل إلى 10 صور للعقار.",

            addPropertyImages:
                "إضافة صور العقار",

            imageUploadDescription:
                "قم برفع صور واضحة توضح العقار من زوايا مختلفة.",

            chooseImages:
                "اختيار الصور",

            cancel:
                "إلغاء",

            createProperty:
                "إضافة العقار",

            creatingProperty:
                "جاري إنشاء العقار...",

            errors: {
                loadGovernorates:
                    "فشل تحميل المحافظات.",

                maximumImages:
                    "يمكنك رفع 10 صور كحد أقصى.",

                propertyTypeRequired:
                    "يرجى اختيار نوع العقار.",

                governorateRequired:
                    "يرجى اختيار المحافظة.",

                locationRequired:
                    "يرجى إدخال موقع العقار.",

                areaRequired:
                    "يرجى إدخال مساحة العقار.",

                askingPriceRequired:
                    "يرجى إدخال السعر المطلوب.",

                descriptionRequired:
                    "يرجى إدخال وصف العقار.",

                createProperty:
                    "فشل إنشاء العقار.",
            },
        },

        details: {
            loading: "جاري تحميل العقار...",
            title: "تفاصيل العقار",
            description: "عرض المعلومات الكاملة عن هذا العقار.",

            editProperty: "تعديل العقار",
            back: "رجوع",
            backToProperties: "العودة إلى العقارات",

            propertyInformation: "معلومات العقار",
            propertyInformationDescription:
                "المعلومات الأساسية عن العقار.",

            propertyId: "رقم العقار",
            propertyType: "نوع العقار",
            governorate: "المحافظة",
            location: "الموقع",
            area: "المساحة",
            askingPrice: "السعر المطلوب",
            created: "تاريخ الإنشاء",
            lastUpdated: "آخر تحديث",

            descriptionSection: "الوصف",
            descriptionSectionDescription:
                "وصف العقار والمعلومات الإضافية.",

            noDescription: "لا يوجد وصف متاح.",

            images: "الصور",
            imagesDescription: "الصور المرفقة بهذا العقار.",
            imageCount: "صورة",
            noImages: "لا توجد صور متاحة.",

            edit: "تعديل",

            status: {
                available: "متاح",
                sold: "تم البيع",
                hidden: "مخفي",
            },

            propertyTypes: {
                apartment: "شقة",
                villa: "فيلا",
                land: "أرض",
                commercial: "تجاري",
                other: "أخرى",
            },

            units: {
                squareMeter: "م²",
                egp: "جنيه مصري",
            },

            errors: {
                loadProperty: "فشل تحميل العقار.",
            },
        },

        edit: {
            loading: "جاري تحميل العقار...",
            backToProperties: "العودة إلى العقارات",
            title: "تعديل العقار",
            description: "تحديث بيانات العقار رقم #{id}.",
            cancel: "إلغاء",

            propertyInformation: "معلومات العقار",
            propertyInformationDescription:
                "تحديث المعلومات الأساسية لهذا العقار.",

            propertyType: "نوع العقار",
            selectPropertyType: "اختر نوع العقار",

            governorate: "المحافظة",
            selectGovernorate: "اختر المحافظة",

            location: "الموقع",
            locationPlaceholder: "أدخل موقع العقار",

            area: "المساحة",
            areaPlaceholder: "120",

            askingPrice: "السعر المطلوب",
            askingPricePlaceholder: "0.00",

            status: "الحالة",

            descriptionSection: "الوصف",
            descriptionSectionDescription:
                "تحديث وصف العقار.",

            propertyDescription: "الوصف",
            propertyDescriptionPlaceholder:
                "أدخل وصف العقار",

            saving: "جاري حفظ التعديلات...",
            saveChanges: "حفظ التعديلات",

            success: "تم تحديث العقار بنجاح.",

            errors: {
                loadProperty: "فشل تحميل العقار.",
                invalidGovernorate: "يرجى اختيار محافظة صحيحة.",
                updateProperty: "فشل تحديث العقار.",
            },
        },

        delete: {
            // ترجمات حذف العقار
        },
    },
};

export default properties;