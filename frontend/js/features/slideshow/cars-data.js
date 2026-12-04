(function (global) {
    "use strict";

    /**
     * Builds a Wikimedia Commons Special:FilePath URL at the requested width.
     * @param {string} fileName
     * @param {number} [width=1400]
     * @returns {string}
     */
    function commonsUrl(fileName, width = 1400) {
        return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=${width}`;
    }

    /**
     * Verified online car catalog (43 vehicles) with primary image, fallback image,
     * Wikipedia article title, and Wikimedia search query for resilient loading.
     */
    const CARS_CATALOG = [
        // Hatchbacks (9)
        {
            name: "Maruti Suzuki Swift",
            brand: "Maruti Suzuki",
            model: "Swift",
            category: "Hatchback",
            image: commonsUrl("Suzuki_Swift_(2024)_hybrid_DSC_7922.jpg"),
            fallbackImage: commonsUrl("Suzuki_Swift_1.2_GL_2024_(1).jpg"),
            wikiTitle: "Suzuki_Swift",
            searchQuery: "Suzuki Swift 2024"
        },
        {
            name: "Maruti Suzuki Baleno",
            brand: "Maruti Suzuki",
            model: "Baleno",
            category: "Hatchback",
            image: commonsUrl("2022_Maruti_Suzuki_Baleno_Alpha_(India)_front_view.jpg"),
            fallbackImage: commonsUrl("2022_Maruti_Suzuki_Baleno_Alpha_(India)_front_view_02.jpg"),
            wikiTitle: "Suzuki_Baleno",
            searchQuery: "Maruti Suzuki Baleno 2022"
        },
        {
            name: "Hyundai i10",
            brand: "Hyundai",
            model: "i10",
            category: "Hatchback",
            image: commonsUrl("Hyundai_i10_001.jpg"),
            fallbackImage: commonsUrl("Hyundai_Grand_i10_front_view.jpg"),
            wikiTitle: "Hyundai_i10",
            searchQuery: "Hyundai i10"
        },
        {
            name: "Hyundai Grand i10 Nios",
            brand: "Hyundai",
            model: "Grand i10 Nios",
            category: "Hatchback",
            image: commonsUrl("Hyundai_AI3_Grand_i10.jpg"),
            fallbackImage: commonsUrl("Car_hyundai_i10_nios_sports_fiery_red_model_2022.jpg"),
            wikiTitle: "Hyundai_i10",
            searchQuery: "Hyundai Grand i10 Nios"
        },
        {
            name: "Renault Kwid",
            brand: "Renault",
            model: "Kwid",
            category: "Hatchback",
            image: commonsUrl("2023_Renault_Kwid_Iconic_(Colombia)_front_view_02.png"),
            fallbackImage: commonsUrl("Renault_Kwid.jpg"),
            wikiTitle: "Renault_Kwid",
            searchQuery: "Renault Kwid"
        },
        {
            name: "Maruti Suzuki Wagon R",
            brand: "Maruti Suzuki",
            model: "Wagon R",
            category: "Hatchback",
            image: commonsUrl("2020_Maruti_Suzuki_Wagon_R_VXi_(O)_(India)_front_view.png"),
            fallbackImage: commonsUrl("Maruti_Suzuki_Wagon_R.jpg"),
            wikiTitle: "Suzuki_Wagon_R",
            searchQuery: "Maruti Suzuki Wagon R"
        },
        {
            name: "Maruti Suzuki Alto K10",
            brand: "Maruti Suzuki",
            model: "Alto K10",
            category: "Hatchback",
            image: commonsUrl("Maruti_Suzuki_Alto_K10_-_front.jpg"),
            fallbackImage: commonsUrl("Maruti_Suzuki_Alto_K10.jpg"),
            wikiTitle: "Suzuki_Alto",
            searchQuery: "Maruti Suzuki Alto K10"
        },
        {
            name: "Hyundai i20",
            brand: "Hyundai",
            model: "i20",
            category: "Hatchback",
            image: commonsUrl("2020_Hyundai_i20_1.5_Asta_(O)_Diesel_(India)_front_view.png"),
            fallbackImage: commonsUrl("Hyundai_i20_1.0_T-GDI_N_Line_(III,_Facelift)_–_h_01032025.jpg"),
            wikiTitle: "Hyundai_i20",
            searchQuery: "Hyundai i20 India"
        },
        {
            name: "Tata Tiago",
            brand: "Tata",
            model: "Tiago",
            category: "Hatchback",
            image: commonsUrl("Tata_tiago.jpg"),
            fallbackImage: commonsUrl("2022_Tata_Tiago_XZA+_rear_20230512.jpg"),
            wikiTitle: "Tata_Tiago",
            searchQuery: "Tata Tiago"
        },

        // SUVs (14)
        {
            name: "Hyundai Creta",
            brand: "Hyundai",
            model: "Creta",
            category: "SUV",
            image: commonsUrl("2024_Hyundai_Creta_1.5_MPi_SX(O)_(India)_front_view.png"),
            fallbackImage: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Hyundai/Creta/8667/1793256627889/front-left-side-47.jpg",
            wikiTitle: "Hyundai_Creta",
            searchQuery: "Hyundai Creta 2024 India"
        },
        {
            name: "Tata Punch",
            brand: "Tata",
            model: "Punch",
            category: "SUV",
            image: commonsUrl("2021_Tata_Punch_Creative_(India)_front_view_01.png"),
            fallbackImage: commonsUrl("2021_Tata_Punch_Creative_(India)_front_view_02.png"),
            wikiTitle: "Tata_Punch",
            searchQuery: "Tata Punch"
        },
        {
            name: "Tata Nexon",
            brand: "Tata",
            model: "Nexon",
            category: "SUV",
            image: commonsUrl("2023_Tata_Nexon_XZA+_front_view.jpg"),
            fallbackImage: commonsUrl("2018_Tata_Nexon_XM.jpg"),
            wikiTitle: "Tata_Nexon",
            searchQuery: "Tata Nexon 2023"
        },
        {
            name: "Maruti Suzuki Brezza",
            brand: "Maruti Suzuki",
            model: "Brezza",
            category: "SUV",
            image: commonsUrl("2022_Maruti_Suzuki_Brezza_ZXi+_(India)_front_view_01.png"),
            fallbackImage: commonsUrl("Maruti_Suzuki_Vitara_Brezza.jpg"),
            wikiTitle: "Suzuki_Vitara_Brezza",
            searchQuery: "Maruti Suzuki Brezza 2022"
        },
        {
            name: "Maruti Suzuki Fronx",
            brand: "Maruti Suzuki",
            model: "Fronx",
            category: "SUV",
            image: commonsUrl("2023_Suzuki_Fronx_1.2_Delta+_(India)_front_view.png"),
            fallbackImage: commonsUrl("2024_Suzuki_Fronx.jpg"),
            wikiTitle: "Suzuki_Fronx",
            searchQuery: "Maruti Suzuki Fronx"
        },
        {
            name: "Kia Seltos",
            brand: "Kia",
            model: "Seltos",
            category: "SUV",
            image: commonsUrl("Kia_Seltos_2024.jpg"),
            fallbackImage: commonsUrl("Kia_Seltos_X-Line_(2026)_(55209379097).jpg"),
            wikiTitle: "Kia_Seltos",
            searchQuery: "Kia Seltos 2024"
        },
        {
            name: "Kia Sonet",
            brand: "Kia",
            model: "Sonet",
            category: "SUV",
            image: commonsUrl("Kia_Sonet_front_view_(India)_01.png"),
            fallbackImage: commonsUrl("2021_Kia_Sonet_1.5_Premiere_(Indonesia)_front_view.jpg"),
            wikiTitle: "Kia_Sonet",
            searchQuery: "Kia Sonet India"
        },
        {
            name: "Maruti Suzuki Grand Vitara",
            brand: "Maruti Suzuki",
            model: "Grand Vitara",
            category: "SUV",
            image: commonsUrl("2022_Maruti_Suzuki_Grand_Vitara_Alpha_Smart_Hybrid_(India)_front_view.png"),
            fallbackImage: commonsUrl("Suzuki_Grand_Vitara_front.JPG"),
            wikiTitle: "Suzuki_Grand_Vitara",
            searchQuery: "Maruti Suzuki Grand Vitara 2022"
        },
        {
            name: "Toyota Urban Cruiser Hyryder",
            brand: "Toyota",
            model: "Urban Cruiser Hyryder",
            category: "SUV",
            image: commonsUrl("2022_Toyota_Urban_Cruiser_Hyryder_V_Hybrid_(India)_front_view.jpg"),
            fallbackImage: commonsUrl("Toyota_Urban_Cruiser_Hyryder_strong_hybrid.jpg"),
            wikiTitle: "Toyota_Urban_Cruiser_Hyryder",
            searchQuery: "Toyota Urban Cruiser Hyryder"
        },
        {
            name: "Mahindra XUV 3XO",
            brand: "Mahindra",
            model: "XUV 3XO",
            category: "SUV",
            image: commonsUrl("Mahindra_XUV_3XO_2025.jpg"),
            fallbackImage: commonsUrl("2025_Mahindra_XUV_3XO_AX7L_rear.jpg"),
            wikiTitle: "Mahindra_XUV300",
            searchQuery: "Mahindra XUV 3XO"
        },
        {
            name: "Mahindra XUV700",
            brand: "Mahindra",
            model: "XUV700",
            category: "SUV",
            image: commonsUrl("2023_Mahindra_XUV700_AX7L_front.jpg"),
            fallbackImage: commonsUrl("2021_Mahindra_XUV700_2.2_AX7_(India)_front_view.png"),
            wikiTitle: "Mahindra_XUV700",
            searchQuery: "Mahindra XUV700"
        },
        {
            name: "Mahindra XUV 7XO",
            brand: "Mahindra",
            model: "XUV 7XO",
            category: "SUV",
            image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/XUV-7XO/13188/1778660966146/front-left-side-47.jpg",
            fallbackImage: commonsUrl("2023_Mahindra_XUV700_AX7L_front.jpg"),
            wikiTitle: "Mahindra_XUV_7XO",
            searchQuery: "Mahindra XUV 7XO"
        },
        {
            name: "Mahindra Scorpio-N",
            brand: "Mahindra",
            model: "Scorpio-N",
            category: "SUV",
            image: commonsUrl("2024_Mahindra_Scorpio_Z8L_front.jpg"),
            fallbackImage: commonsUrl("Mahindra_Scorpio.jpg"),
            wikiTitle: "Mahindra_Scorpio",
            searchQuery: "Mahindra Scorpio N"
        },
        {
            name: "Mahindra Thar",
            brand: "Mahindra",
            model: "Thar",
            category: "SUV",
            image: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/Thar/10741/1755775915560/front-left-side-47.jpg",
            fallbackImage: commonsUrl('Mahindra_Thar_SUV_in_"Red_Rage"_color_at_Ashiana_Brahmanda,_East_Singbhum_India_(Ank_Kumar,_Infosys_limited)_03.jpg'),
            wikiTitle: "Mahindra_Thar",
            searchQuery: "Mahindra Thar"
        },

        // Sedans (6)
        {
            name: "Honda City",
            brand: "Honda",
            model: "City",
            category: "Sedan",
            image: commonsUrl("2026_Honda_City_e-HEV_RS_(1).jpg"),
            fallbackImage: commonsUrl("Honda_City_1.5_E_2024.jpg"),
            wikiTitle: "Honda_City",
            searchQuery: "Honda City 2024"
        },
        {
            name: "Maruti Suzuki Dzire",
            brand: "Maruti Suzuki",
            model: "Dzire",
            category: "Sedan",
            image: commonsUrl("Suzuki_Dzire_2024_ZXI+.jpg"),
            fallbackImage: commonsUrl("Maruti_Suzuki_Dzire_VXi_VVT_(front).JPG"),
            wikiTitle: "Suzuki_Dzire",
            searchQuery: "Suzuki Dzire 2024"
        },
        {
            name: "Honda Amaze",
            brand: "Honda",
            model: "Amaze",
            category: "Sedan",
            image: commonsUrl("2024_Honda_Amaze_ZX.png"),
            fallbackImage: commonsUrl("Honda_Amaze_2018_(front)_in_Uttar_Pradesh.jpg"),
            wikiTitle: "Honda_Amaze",
            searchQuery: "Honda Amaze"
        },
        {
            name: "Volkswagen Virtus",
            brand: "Volkswagen",
            model: "Virtus",
            category: "Sedan",
            image: commonsUrl("2022_Volkswagen_Virtus_1.5_GT_(India)_front_view_01.png"),
            fallbackImage: commonsUrl("2023_Volkswagen_Virtus_Topline_front_20230520.jpg"),
            wikiTitle: "Volkswagen_Virtus",
            searchQuery: "Volkswagen Virtus India"
        },
        {
            name: "Skoda Slavia",
            brand: "Škoda",
            model: "Slavia",
            category: "Sedan",
            image: commonsUrl("2021_Škoda_Slavia_1.5_TSI_Style_(India)_front_view.png"),
            fallbackImage: commonsUrl("Skoda_Slavia_Side_view.jpg"),
            wikiTitle: "Škoda_Slavia",
            searchQuery: "Skoda Slavia India"
        },
        {
            name: "Hyundai Verna",
            brand: "Hyundai",
            model: "Verna",
            category: "Sedan",
            image: commonsUrl("Hyundai_Accent_1.5_MPI_Smart+_(VI)_–_f_08032025.jpg"),
            fallbackImage: commonsUrl("Hyundai_Verna_2019.jpg"),
            wikiTitle: "Hyundai_Accent",
            searchQuery: "Hyundai Verna"
        },

        // MPVs & Full-Size SUV (6)
        {
            name: "Toyota Innova Crysta",
            brand: "Toyota",
            model: "Innova Crysta",
            category: "MPV",
            image: commonsUrl("Toyota_Innova_Crysta.jpg"),
            fallbackImage: commonsUrl("Toyota_Zenix_2.0_V_2023_(1).jpg"),
            wikiTitle: "Toyota_Innova",
            searchQuery: "Toyota Innova Crysta"
        },
        {
            name: "Toyota Innova Hycross",
            brand: "Toyota",
            model: "Innova Hycross",
            category: "MPV",
            image: commonsUrl("Toyota_Zenix_2.0_V_2023_(1).jpg"),
            fallbackImage: commonsUrl("Toyota_Innova_Crysta.jpg"),
            wikiTitle: "Toyota_Innova",
            searchQuery: "Toyota Innova Hycross Zenix"
        },
        {
            name: "Maruti Suzuki Ertiga",
            brand: "Maruti Suzuki",
            model: "Ertiga",
            category: "MPV",
            image: commonsUrl("2022_Maruti_Suzuki_Ertiga_LXi.jpg"),
            fallbackImage: commonsUrl("2025_Maruti_Suzuki_Ertiga_VXi_S-CNG.png"),
            wikiTitle: "Suzuki_Ertiga",
            searchQuery: "Maruti Suzuki Ertiga"
        },
        {
            name: "Maruti Suzuki XL6",
            brand: "Maruti Suzuki",
            model: "XL6",
            category: "MPV",
            image: commonsUrl("Maruti_Suzuki_XL6_(front).jpg"),
            fallbackImage: commonsUrl("2022_Maruti_Suzuki_Ertiga_LXi.jpg"),
            wikiTitle: "Suzuki_Ertiga",
            searchQuery: "Maruti Suzuki XL6"
        },
        {
            name: "Toyota Fortuner",
            brand: "Toyota",
            model: "Fortuner",
            category: "Full-Size SUV",
            image: commonsUrl("Toyota_Fortuner_2.4_GD-6.jpg"),
            fallbackImage: commonsUrl("Toyota_Fortuner_(pre-facelift).jpg"),
            wikiTitle: "Toyota_Fortuner",
            searchQuery: "Toyota Fortuner"
        },
        {
            name: "Kia Carens",
            brand: "Kia",
            model: "Carens",
            category: "MPV",
            image: commonsUrl("Kia_Carens_2024_Model.jpg"),
            fallbackImage: commonsUrl("2025_Kia_Carens_Clavis_HTX_Plus.png"),
            wikiTitle: "Kia_Carens",
            searchQuery: "Kia Carens 2024"
        },

        // EVs (8)
        {
            name: "MG Windsor EV",
            brand: "MG",
            model: "Windsor EV",
            category: "EV",
            image: "https://stimg.cardekho.com/images/carexteriorimages/930x620/MG/Windsor-EV/11848/1755845275936/front-left-side-47.jpg",
            fallbackImage: commonsUrl("Baojun_Yunduo_010.jpg"),
            wikiTitle: "Baojun_Yunduo",
            searchQuery: "Baojun Yunduo"
        },
        {
            name: "Tata Nexon EV",
            brand: "Tata",
            model: "Nexon EV",
            category: "EV",
            image: commonsUrl("2020_Tata_Nexon_EV_(India)_front_view.png"),
            fallbackImage: commonsUrl("Tata_Nexon_EV_in_Hyderabad_02.jpg"),
            wikiTitle: "Tata_Nexon",
            searchQuery: "Tata Nexon EV"
        },
        {
            name: "Tata Punch EV",
            brand: "Tata",
            model: "Punch EV",
            category: "EV",
            image: commonsUrl("Tata_punch.ev.jpg"),
            fallbackImage: commonsUrl("2021_Tata_Punch_Creative_(India)_front_view_01.png"),
            wikiTitle: "Tata_Punch",
            searchQuery: "Tata Punch EV"
        },
        {
            name: "Tata Tiago EV",
            brand: "Tata",
            model: "Tiago EV",
            category: "EV",
            image: commonsUrl("2022_Tata_Tiago_EV_IB_XZ+_Tech_LR_front_view.png"),
            fallbackImage: commonsUrl("Tata_tiago.jpg"),
            wikiTitle: "Tata_Tiago",
            searchQuery: "Tata Tiago EV"
        },
        {
            name: "Mahindra XEV 9e",
            brand: "Mahindra",
            model: "XEV 9e",
            category: "EV",
            image: commonsUrl("Mahindra_XEV_9E.jpg"),
            fallbackImage: commonsUrl("Mahindra_BE6_pic_1_(cropped).jpg"),
            wikiTitle: "Mahindra_XEV_9e",
            searchQuery: "Mahindra XEV 9e"
        },
        {
            name: "Mahindra XEV 9S",
            brand: "Mahindra",
            model: "XEV 9S",
            category: "EV",
            image: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Mahindra/XEV-9S/9266/1779885401053/front-left-side-47.jpg",
            fallbackImage: commonsUrl("Mahindra_XEV_9E.jpg"),
            wikiTitle: "Mahindra_XEV_9S",
            searchQuery: "Mahindra XEV 9S"
        },
        {
            name: "Mahindra BE 6",
            brand: "Mahindra",
            model: "BE 6",
            category: "EV",
            image: commonsUrl("Mahindra_BE6_pic_1_(cropped).jpg"),
            fallbackImage: commonsUrl("Mahindra_BE6_pic_1.jpg"),
            wikiTitle: "Mahindra_BE_6",
            searchQuery: "Mahindra BE 6"
        },
        {
            name: "MG Comet EV",
            brand: "MG",
            model: "Comet EV",
            category: "EV",
            image: commonsUrl("2023_MG_Comet_EV_Plush_(India).png"),
            fallbackImage: commonsUrl("MG_Comet_EV_side_view.jpg"),
            wikiTitle: "Wuling_Air_EV",
            searchQuery: "MG Comet EV"
        }
    ];

    function toSlug(name) {
        return String(name)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
    }

    global.CARS_CATALOG = CARS_CATALOG.map((car) => ({
        ...car,
        slug: toSlug(car.name)
    }));
})(typeof window !== "undefined" ? window : globalThis);
