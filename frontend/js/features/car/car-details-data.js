(function (global) {
    "use strict";

    /**
     * Color helper for monotone and dual-tone factory paints.
     */
    function c(name, hex, roofHex) {
        return roofHex ? { name, hex, roofHex } : { name, hex };
    }

    /**
     * Variant helper with exact single-value pricing and powertrain specs.
     */
    function v(name, fuel, transmission, exShowroom, onRoadBengaluru, mileage, engine, highlight) {
        return { name, fuel, transmission, exShowroom, onRoadBengaluru, mileage, engine, highlight };
    }

    const CAR_DETAILS_BY_SLUG = {
        "maruti-suzuki-swift": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Pearl Arctic White", "#f3f4f6"),
                c("Sizzling Red", "#c81e2b"),
                c("Luster Blue", "#1e4b8f"),
                c("Magma Grey", "#5b6068"),
                c("Splendid Silver", "#b7bec7"),
                c("Bluish Black", "#161a22"),
                c("Sizzling Red / Bluish Black Roof", "#c81e2b", "#161a22"),
                c("Pearl Arctic White / Bluish Black Roof", "#f3f4f6", "#161a22"),
                c("Luster Blue / Bluish Black Roof", "#1e4b8f", "#161a22")
            ],
            variants: [
                v("LXi", "Petrol", "5-Speed MT", "₹5.84 Lakh", "₹7.07 Lakh", "25.35 km/l", "1.2L Z-Series 3-Cyl Petrol", "Entry trim with 6 airbags, ESP & hill-hold assist"),
                v("VXi", "Petrol", "5-Speed MT", "₹6.68 Lakh", "₹8.06 Lakh", "25.35 km/l", "1.2L Z-Series 3-Cyl Petrol", "7-inch SmartPlay Pro touchscreen & steering audio controls"),
                v("VXi AMT", "Petrol", "5-Speed AMT", "₹7.18 Lakh", "₹8.65 Lakh", "26.25 km/l", "1.2L Z-Series 3-Cyl Petrol", "Two-pedal AGS convenience with ESP & rear defogger"),
                v("VXi CNG", "CNG", "5-Speed MT", "₹7.65 Lakh", "₹9.18 Lakh", "35.34 km/kg", "1.2L Z-Series S-CNG", "Factory-fitted CNG efficiency with 6 airbags standard"),
                v("ZXi", "Petrol", "5-Speed MT", "₹7.62 Lakh", "₹9.16 Lakh", "25.35 km/l", "1.2L Z-Series 3-Cyl Petrol", "LED projector headlamps, alloy wheels & wireless phone charger"),
                v("ZXi AMT", "Petrol", "5-Speed AMT", "₹8.07 Lakh", "₹9.69 Lakh", "26.25 km/l", "1.2L Z-Series 3-Cyl Petrol", "LED DRLs, push-button start & 5-speed AMT"),
                v("ZXi CNG", "CNG", "5-Speed MT", "₹8.51 Lakh", "₹10.23 Lakh", "35.34 km/kg", "1.2L Z-Series S-CNG", "Top-trim CNG with alloy wheels, rear AC vents & wireless charger"),
                v("ZXi Plus", "Petrol", "5-Speed MT", "₹8.96 Lakh", "₹9.95 Lakh", "25.35 km/l", "1.2L Z-Series 3-Cyl Petrol", "9-inch SmartPlay Pro+, cruise control & precision-cut alloys"),
                v("ZXi Plus AMT", "Petrol", "5-Speed AMT", "₹9.46 Lakh", "₹10.57 Lakh", "26.25 km/l", "1.2L Z-Series 3-Cyl Petrol", "Flagship automatic with Arkamys sound, reverse camera & paddle shifters")
            ]
        },

        "maruti-suzuki-baleno": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Nexa Blue", "#1c3f77"),
                c("Opulent Red", "#a31824"),
                c("Grandeur Grey", "#555a61"),
                c("Splendid Silver", "#b8bfc8"),
                c("Enigmatic Teal Green", "#1b595b"),
                c("Arctic White", "#f2f3f5"),
                c("Bluish Black", "#151921")
            ],
            variants: [
                v("Sigma", "Petrol", "5-Speed MT", "₹6.10 Lakh", "₹7.38 Lakh", "22.35 km/l", "1.2L 4-Cyl DualJet Petrol", "Base NEXA trim with projector lamps, ESP & automatic climate control"),
                v("Delta", "Petrol", "5-Speed MT", "₹7.00 Lakh", "₹8.44 Lakh", "22.35 km/l", "1.2L 4-Cyl DualJet Petrol", "7-inch SmartPlay Studio & electrically foldable ORVMs"),
                v("Delta AMT", "Petrol", "5-Speed AMT", "₹7.50 Lakh", "₹9.03 Lakh", "22.94 km/l", "1.2L 4-Cyl DualJet Petrol", "Effortless 5-speed AGS automatic with hill-hold assist"),
                v("Delta CNG", "CNG", "5-Speed MT", "₹7.92 Lakh", "₹9.53 Lakh", "30.61 km/kg", "1.2L DualJet S-CNG", "High-mileage NEXA S-CNG with touchscreen infotainment"),
                v("Zeta", "Petrol", "5-Speed MT", "₹8.00 Lakh", "₹9.62 Lakh", "22.35 km/l", "1.2L 4-Cyl DualJet Petrol", "6 airbags, LED projector headlamps, rear AC vents & push-button start"),
                v("Zeta AMT", "Petrol", "5-Speed AMT", "₹8.50 Lakh", "₹10.25 Lakh", "22.94 km/l", "1.2L 4-Cyl DualJet Petrol", "6 airbags, connected Suzuki Connect telematics & AMT"),
                v("Alpha", "Petrol", "5-Speed MT", "₹9.10 Lakh", "₹10.94 Lakh", "22.35 km/l", "1.2L 4-Cyl DualJet Petrol", "Head-Up Display (HUD), 360° camera & 9-inch SmartPlay Pro+"),
                v("Alpha (O) AMT", "Petrol", "5-Speed AMT", "₹9.99 Lakh", "₹11.99 Lakh", "22.94 km/l", "1.2L 4-Cyl DualJet Petrol", "Flagship automatic with UV-cut glass, cruise control & 360° camera")
            ]
        },

        "hyundai-i10": {
            status: "Discontinued (Last Recorded & Used Market)",
            seating: "5 Seater",
            colors: [
                c("Pure White", "#f4f4f6"),
                c("Sleek Silver", "#bec4cc"),
                c("Star Dust", "#595e66"),
                c("Electric Red", "#c92028"),
                c("Wine Red", "#6e1b26")
            ],
            variants: [
                v("D-Lite 1.1", "Petrol", "5-Speed MT", "₹3.82 Lakh", "₹1.10 Lakh (Used)", "19.81 km/l", "1.1L iRDE2 Petrol", "Classic city hatchback entry variant"),
                v("Era 1.1", "Petrol", "5-Speed MT", "₹4.35 Lakh", "₹1.45 Lakh (Used)", "19.81 km/l", "1.1L iRDE2 Petrol", "Electric power steering & front power windows"),
                v("Magna 1.2", "Petrol", "5-Speed MT", "₹4.95 Lakh", "₹1.85 Lakh (Used)", "20.36 km/l", "1.2L Kappa Petrol", "Body-colored bumpers, central locking & 4-cyl Kappa refinement"),
                v("Sportz 1.2", "Petrol", "5-Speed MT", "₹5.55 Lakh", "₹2.15 Lakh (Used)", "20.36 km/l", "1.2L Kappa Petrol", "Keyless entry, integrated 2-DIN audio & rear wiper"),
                v("Asta 1.2 AT", "Petrol", "4-Speed AT", "₹6.31 Lakh", "₹2.50 Lakh (Used)", "16.95 km/l", "1.2L Kappa Petrol", "Top trim with electric sunroof, alloy wheels & 4-speed automatic")
            ]
        },

        "hyundai-grand-i10-nios": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Atlas White", "#f3f4f6"),
                c("Fiery Red", "#cb1d26"),
                c("Typhoon Silver", "#b9c0c8"),
                c("Titan Grey", "#565a62"),
                c("Aqua Teal", "#247078"),
                c("Titanium Black", "#1a1c22"),
                c("Titan Grey Matte", "#464a50")
            ],
            variants: [
                v("Era 1.2 Kappa", "Petrol", "5-Speed MT", "₹5.60 Lakh", "₹6.87 Lakh", "20.70 km/l", "1.2L 4-Cyl Kappa Petrol", "6 airbags standard, ABS with EBD & digital speedo"),
                v("Magna 1.2 Kappa", "Petrol", "5-Speed MT", "₹6.37 Lakh", "₹7.72 Lakh", "20.70 km/l", "1.2L 4-Cyl Kappa Petrol", "Rear AC vents, ESC, VSM & hill-start assist"),
                v("Magna AMT", "Petrol", "5-Speed AMT", "₹6.85 Lakh", "₹8.30 Lakh", "20.10 km/l", "1.2L 4-Cyl Kappa Petrol", "Smart Auto AMT with steering-mounted audio controls"),
                v("Magna Hy-CNG Duo", "CNG", "5-Speed MT", "₹7.25 Lakh", "₹8.83 Lakh", "27.00 km/kg", "1.2L Bi-Fuel CNG", "Twin-cylinder CNG boot usability with factory warranty"),
                v("Sportz 1.2 VTVT", "Petrol", "5-Speed MT", "₹6.93 Lakh", "₹8.36 Lakh", "20.70 km/l", "1.2L 4-Cyl Kappa Petrol", "8-inch touchscreen, cruise control & rear parking camera"),
                v("Sportz AMT", "Petrol", "5-Speed AMT", "₹7.45 Lakh", "₹8.97 Lakh", "20.10 km/l", "1.2L 4-Cyl Kappa Petrol", "Automatic convenience with auto climate control & alloys"),
                v("Sportz Hy-CNG Duo", "CNG", "5-Speed MT", "₹7.83 Lakh", "₹9.42 Lakh", "27.00 km/kg", "1.2L Bi-Fuel CNG", "8-inch touchscreen, LED DRLs & dual-cylinder CNG"),
                v("Asta 1.2 Kappa", "Petrol", "5-Speed MT", "₹7.65 Lakh", "₹9.11 Lakh", "20.70 km/l", "1.2L 4-Cyl Kappa Petrol", "Wireless charger, diamond-cut alloys & push-button start"),
                v("Asta AMT", "Petrol", "5-Speed AMT", "₹8.09 Lakh", "₹9.76 Lakh", "20.10 km/l", "1.2L 4-Cyl Kappa Petrol", "Flagship automatic with projector headlamps & wireless pad")
            ]
        },

        "renault-kwid": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Ice Cool White", "#f3f4f5"),
                c("Fiery Red", "#c91f2a"),
                c("Moonlight Silver", "#bfc5cd"),
                c("Outback Bronze", "#6f5642"),
                c("Zanskar Blue", "#204e8a"),
                c("Ice Cool White / Mystery Black Roof", "#f3f4f5", "#181a1f")
            ],
            variants: [
                v("Evolution (Base)", "Petrol", "5-Speed MT", "₹4.53 Lakh", "₹5.44 Lakh", "21.46 km/l", "1.0L SCe 3-Cyl Petrol", "Digital LED instrument cluster & 184 mm ground clearance"),
                v("RXT", "Petrol", "5-Speed MT", "₹5.19 Lakh", "₹6.15 Lakh", "21.46 km/l", "1.0L SCe 3-Cyl Petrol", "8-inch MediaNAV Evolution touchscreen & reverse camera"),
                v("RXT AMT", "Petrol", "5-Speed AMT", "₹5.61 Lakh", "₹6.65 Lakh", "22.30 km/l", "1.0L SCe 3-Cyl Petrol", "Easy-R rotary AMT dial & Apple CarPlay / Android Auto"),
                v("Climber", "Petrol", "5-Speed MT", "₹5.42 Lakh", "₹6.42 Lakh", "21.46 km/l", "1.0L SCe 3-Cyl Petrol", "SUV-inspired skid plates, roof rails & sporty orange accents"),
                v("Climber AMT", "Petrol", "5-Speed AMT", "₹5.84 Lakh", "₹6.74 Lakh", "22.30 km/l", "1.0L SCe 3-Cyl Petrol", "Top automatic Climber with dual-tone roof option")
            ]
        },

        "maruti-suzuki-wagon-r": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Solid White", "#f4f4f6"),
                c("Poolside Blue", "#2564a8"),
                c("Magma Grey", "#555961"),
                c("Silky Silver", "#c1c6ce"),
                c("Nutmeg Brown", "#5e4334"),
                c("Gallant Red", "#b81c28"),
                c("Bluish Black", "#161920"),
                c("Gallant Red / Black Roof", "#b81c28", "#161920"),
                c("Magma Grey / Black Roof", "#555961", "#161920")
            ],
            variants: [
                v("LXi 1.0", "Petrol", "5-Speed MT", "₹4.99 Lakh", "₹6.00 Lakh", "24.35 km/l", "1.0L K10C DualJet Petrol", "Tall-boy cabin space with 60:40 rear split & ABS"),
                v("LXi CNG", "CNG", "5-Speed MT", "₹5.95 Lakh", "₹7.23 Lakh", "34.05 km/kg", "1.0L K10C S-CNG", "High-efficiency city & highway S-CNG"),
                v("VXi 1.0", "Petrol", "5-Speed MT", "₹5.52 Lakh", "₹6.66 Lakh", "24.35 km/l", "1.0L K10C DualJet Petrol", "Tilt steering, power ORVMs & idle start-stop"),
                v("VXi AGS", "Petrol", "5-Speed AMT", "₹6.00 Lakh", "₹7.23 Lakh", "25.19 km/l", "1.0L K10C DualJet Petrol", "Best-selling automatic tall-boy with hill-hold assist"),
                v("VXi CNG", "CNG", "5-Speed MT", "₹6.45 Lakh", "₹7.80 Lakh", "34.05 km/kg", "1.0L K10C S-CNG", "Comfort CNG trim with speed-sensing auto door lock"),
                v("ZXi 1.2", "Petrol", "5-Speed MT", "₹6.28 Lakh", "₹7.55 Lakh", "23.56 km/l", "1.2L 4-Cyl K12N Petrol", "Punchy 4-cylinder 1.2L engine & steering controls"),
                v("ZXi AGS 1.2", "Petrol", "5-Speed AMT", "₹6.78 Lakh", "₹8.15 Lakh", "24.43 km/l", "1.2L 4-Cyl K12N Petrol", "4-cylinder smoothness paired with 5-speed AGS"),
                v("ZXi Plus 1.2", "Petrol", "5-Speed MT", "₹6.88 Lakh", "₹8.25 Lakh", "23.56 km/l", "1.2L 4-Cyl K12N Petrol", "7-inch SmartPlay Studio, alloy wheels & front fog lamps"),
                v("ZXi Plus AGS DT", "Petrol", "5-Speed AMT", "₹7.15 Lakh", "₹8.44 Lakh", "24.43 km/l", "1.2L 4-Cyl K12N Petrol", "Flagship dual-tone automatic with 4-speaker audio")
            ]
        },

        "maruti-suzuki-alto-k10": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Solid White", "#f3f4f6"),
                c("Silky Silver", "#bfc5cd"),
                c("Granite Grey", "#52575e"),
                c("Speedy Blue", "#1c54a6"),
                c("Sizzling Red", "#c91f2a"),
                c("Earth Gold", "#a78b56"),
                c("Bluish Black", "#161a21")
            ],
            variants: [
                v("STD (O)", "Petrol", "5-Speed MT", "₹3.70 Lakh", "₹4.51 Lakh", "24.39 km/l", "1.0L K10C 3-Cyl Petrol", "India's accessible hatchback with 6 airbags standard"),
                v("LXi (O)", "Petrol", "5-Speed MT", "₹4.02 Lakh", "₹4.86 Lakh", "24.39 km/l", "1.0L K10C 3-Cyl Petrol", "Air conditioning, body-colored bumpers & power steering"),
                v("VXi (O)", "Petrol", "5-Speed MT", "₹4.53 Lakh", "₹5.48 Lakh", "24.39 km/l", "1.0L K10C 3-Cyl Petrol", "SmartPlay Dock audio, front power windows & central locking"),
                v("VXi AGS", "Petrol", "5-Speed AMT", "₹4.98 Lakh", "₹5.95 Lakh", "24.90 km/l", "1.0L K10C 3-Cyl Petrol", "Easy city driving with 5-speed AGS automatic"),
                v("VXi Plus (O)", "Petrol", "5-Speed MT", "₹5.02 Lakh", "₹6.04 Lakh", "24.39 km/l", "1.0L K10C 3-Cyl Petrol", "7-inch SmartPlay Studio touchscreen & steering controls"),
                v("VXi Plus AGS", "Petrol", "5-Speed AMT", "₹5.45 Lakh", "₹6.50 Lakh", "24.90 km/l", "1.0L K10C 3-Cyl Petrol", "Top automatic with touchscreen & 4 speakers"),
                v("VXi S-CNG", "CNG", "5-Speed MT", "₹5.75 Lakh", "₹6.85 Lakh", "33.85 km/kg", "1.0L K10C S-CNG", "Ultra-low running cost factory S-CNG")
            ]
        },

        "hyundai-i20": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Fiery Red", "#ca1d27"),
                c("Typhoon Silver", "#bcc3cb"),
                c("Atlas White", "#f3f4f6"),
                c("Starry Night", "#1f2e47"),
                c("Titan Grey", "#575c64"),
                c("Abyss Black", "#15171c"),
                c("Atlas White / Abyss Black Roof", "#f3f4f6", "#15171c")
            ],
            variants: [
                v("Era", "Petrol", "5-Speed MT", "₹6.00 Lakh", "₹7.26 Lakh", "16.00 km/l", "1.2L 4-Cyl Kappa Petrol", "6 airbags standard, digital cluster & Type-C charger"),
                v("Magna Executive", "Petrol", "5-Speed MT", "₹6.78 Lakh", "₹8.14 Lakh", "16.00 km/l", "1.2L 4-Cyl Kappa Petrol", "LED DRLs, TPMS highline & rear AC vents"),
                v("Magna", "Petrol", "5-Speed MT", "₹7.09 Lakh", "₹8.50 Lakh", "16.00 km/l", "1.2L 4-Cyl Kappa Petrol", "Electric sunroof & 8-inch infotainment display"),
                v("Sportz", "Petrol", "5-Speed MT", "₹7.95 Lakh", "₹9.45 Lakh", "18.00 km/l", "1.2L 4-Cyl Kappa Petrol", "Cruise control, 16-inch styled wheels & auto AC"),
                v("Sportz (O)", "Petrol", "5-Speed MT", "₹8.49 Lakh", "₹10.11 Lakh", "18.00 km/l", "1.2L 4-Cyl Kappa Petrol", "Electric sunroof, wireless charging & Bose prep"),
                v("Sportz iVT", "Petrol", "iVT Automatic", "₹9.15 Lakh", "₹10.88 Lakh", "19.65 km/l", "1.2L 4-Cyl Kappa Petrol", "Smooth CVT/iVT automatic for urban commuting"),
                v("Asta (O)", "Petrol", "5-Speed MT", "₹9.39 Lakh", "₹11.12 Lakh", "18.00 km/l", "1.2L 4-Cyl Kappa Petrol", "10.25-inch HD screen, Bose 7-speaker audio & LED headlamps"),
                v("Asta (O) Knight iVT", "Petrol", "iVT Automatic", "₹10.95 Lakh", "₹13.05 Lakh", "19.65 km/l", "1.2L 4-Cyl Kappa Petrol", "All-black Knight edition automatic with connected Bluelink")
            ]
        },

        "tata-tiago": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Flame Red", "#c7232c"),
                c("Opal White", "#f1f2f4"),
                c("Daytona Grey", "#555a63"),
                c("Midnight Plum", "#3d2238"),
                c("Tropical Mist", "#2c6b74")
            ],
            variants: [
                v("Smart", "Petrol", "5-Speed MT", "₹4.80 Lakh", "₹5.79 Lakh", "20.09 km/l", "1.2L 3-Cyl Revotron Petrol", "4-star Global NCAP body shell & dual airbags"),
                v("Pure", "Petrol", "5-Speed MT", "₹5.65 Lakh", "₹6.79 Lakh", "20.09 km/l", "1.2L 3-Cyl Revotron Petrol", "Harman infotainment & steering-mounted controls"),
                v("Pure Plus", "Petrol", "5-Speed MT", "₹6.18 Lakh", "₹7.44 Lakh", "20.09 km/l", "1.2L 3-Cyl Revotron Petrol", "7-inch touchscreen with Apple CarPlay & Android Auto"),
                v("Pure Plus AMT", "Petrol", "5-Speed AMT", "₹6.65 Lakh", "₹7.98 Lakh", "19.00 km/l", "1.2L 3-Cyl Revotron Petrol", "Two-pedal automatic city hatchback"),
                v("Creative", "Petrol", "5-Speed MT", "₹7.10 Lakh", "₹8.56 Lakh", "20.09 km/l", "1.2L 3-Cyl Revotron Petrol", "15-inch alloys, auto AC & reverse camera"),
                v("Creative Plus", "Petrol", "5-Speed MT", "₹7.42 Lakh", "₹8.93 Lakh", "20.09 km/l", "1.2L 3-Cyl Revotron Petrol", "LED projector headlamps & contrast dual-tone roof"),
                v("Creative Plus CNG AMT", "CNG", "5-Speed AMT", "₹8.67 Lakh", "₹10.44 Lakh", "26.49 km/kg", "1.2L Twin-Cylinder iCNG", "Twin-cylinder CNG paired with automatic transmission")
            ]
        },

        "hyundai-creta": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Robust Emerald Pearl", "#163b36"),
                c("Fiery Red", "#c61e28"),
                c("Ranger Khaki", "#5b5c49"),
                c("Abyss Black", "#14161b"),
                c("Atlas White", "#f3f4f6"),
                c("Titan Grey", "#5a5e66"),
                c("Atlas White / Black Roof", "#f3f4f6", "#14161b")
            ],
            variants: [
                v("E 1.5 Petrol", "Petrol", "6-Speed MT", "₹10.91 Lakh", "₹13.51 Lakh", "17.40 km/l", "1.5L MPi Petrol", "6 airbags, all-wheel disc brakes & TPMS"),
                v("EX 1.5 Petrol", "Petrol", "6-Speed MT", "₹12.05 Lakh", "₹14.91 Lakh", "17.40 km/l", "1.5L MPi Petrol", "8-inch touchscreen with wireless smartphone connectivity"),
                v("EX (O) 1.5 Petrol", "Petrol", "6-Speed MT", "₹13.10 Lakh", "₹16.21 Lakh", "17.40 km/l", "1.5L MPi Petrol", "Panoramic sunroof & LED reading lamps"),
                v("S (O) 1.5 Petrol", "Petrol", "6-Speed MT", "₹14.18 Lakh", "₹17.51 Lakh", "17.40 km/l", "1.5L MPi Petrol", "Dual-zone automatic AC, quad-beam LEDs & 17-inch alloys"),
                v("SX 1.5 Petrol", "Petrol", "6-Speed MT", "₹15.05 Lakh", "₹18.57 Lakh", "17.40 km/l", "1.5L MPi Petrol", "10.25-inch infotainment, ambient light & puddle lamps"),
                v("SX Tech iVT", "Petrol", "iVT Automatic", "₹17.15 Lakh", "₹21.25 Lakh", "17.70 km/l", "1.5L MPi Petrol", "Level 2 ADAS, Bose 8-speaker audio & iVT automatic"),
                v("SX (O) 1.5 Diesel AT", "Diesel", "6-Speed AT", "₹19.99 Lakh", "₹24.80 Lakh", "19.10 km/l", "1.5L U2 CRDi Diesel", "Ventilated seats, 360° camera, Level 2 ADAS & diesel torque"),
                v("SX (O) Turbo DCT", "Turbo Petrol", "7-Speed DCT", "₹20.46 Lakh", "₹25.37 Lakh", "18.40 km/l", "1.5L Turbo GDi Petrol", "Flagship 160 PS turbo DCT with dual 10.25-inch HD screens")
            ]
        },

        "tata-punch": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Pristine White", "#f2f3f5"),
                c("Bengal Rouge", "#a8242e"),
                c("Daytona Grey", "#565b63"),
                c("Coorg Clouds", "#a4b3be"),
                c("Cyantafic Blue", "#2b6f8f"),
                c("Caramel", "#b67e4d"),
                c("Bengal Rouge / Black Roof", "#a8242e", "#15171c")
            ],
            variants: [
                v("Pure", "Petrol", "5-Speed MT", "₹6.70 Lakh", "₹8.09 Lakh", "18.82 km/l", "1.2L Revotron Petrol", "5-star safety shell, 90° opening doors & dual airbags"),
                v("Pure CNG", "CNG", "5-Speed MT", "₹7.74 Lakh", "₹9.31 Lakh", "26.99 km/kg", "1.2L Twin-Cylinder iCNG", "Practical boot space with twin under-floor CNG tanks"),
                v("Pure Plus", "Petrol", "5-Speed MT", "₹7.22 Lakh", "₹8.70 Lakh", "18.82 km/l", "1.2L Revotron Petrol", "Steering audio controls & central remote locking"),
                v("Pure Plus AMT", "Petrol", "5-Speed AMT", "₹7.80 Lakh", "₹9.38 Lakh", "18.80 km/l", "1.2L Revotron Petrol", "City-friendly micro-SUV automatic"),
                v("Adventure", "Petrol", "5-Speed MT", "₹7.82 Lakh", "₹9.41 Lakh", "18.82 km/l", "1.2L Revotron Petrol", "Harman infotainment, reverse camera & follow-me headlamps"),
                v("Adventure AMT", "Petrol", "5-Speed AMT", "₹8.40 Lakh", "₹10.12 Lakh", "18.80 km/l", "1.2L Revotron Petrol", "Traction Pro mode with AMT convenience"),
                v("Adventure CNG AMT", "CNG", "5-Speed AMT", "₹9.44 Lakh", "₹11.34 Lakh", "26.99 km/kg", "1.2L Twin-Cylinder iCNG", "Automatic twin-cylinder CNG micro-SUV"),
                v("Creative Plus S AMT", "Petrol", "5-Speed AMT", "₹10.84 Lakh", "₹13.43 Lakh", "18.80 km/l", "1.2L Revotron Petrol", "Voice-assisted electric sunroof, 10.25-inch screen & wireless charger")
            ]
        },

        "tata-nexon": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Creative Ocean", "#216f8e"),
                c("Fearless Purple", "#553875"),
                c("Daytona Grey", "#555a62"),
                c("Calgary White", "#f2f3f5"),
                c("Atlas Black", "#15171d"),
                c("Pure Grey", "#7a8089"),
                c("Fearless Purple / Black Roof", "#553875", "#15171d")
            ],
            variants: [
                v("Smart", "Turbo Petrol", "5-Speed MT", "₹7.45 Lakh", "₹8.96 Lakh", "17.44 km/l", "1.2L Revotron Turbo Petrol", "6 airbags, LED headlamps & electronic stability program"),
                v("Smart Plus S", "Turbo Petrol", "5-Speed MT", "₹8.57 Lakh", "₹10.32 Lakh", "17.44 km/l", "1.2L Revotron Turbo Petrol", "Electric sunroof, 7-inch Harman touchscreen & auto headlamps"),
                v("Pure Plus S", "Turbo Petrol", "6-Speed MT", "₹9.42 Lakh", "₹11.32 Lakh", "17.44 km/l", "1.2L Revotron Turbo Petrol", "6-speed gearbox, bi-function LED lamps & touch AC panel"),
                v("Pure Plus S AMT", "Turbo Petrol", "6-Speed AMT", "₹10.05 Lakh", "₹12.46 Lakh", "17.18 km/l", "1.2L Revotron Turbo Petrol", "Paddle shifters & 6-speed AMT"),
                v("Pure Plus S CNG", "CNG", "6-Speed MT", "₹10.27 Lakh", "₹12.73 Lakh", "24.00 km/kg", "1.2L Turbo iCNG", "India's first turbocharged CNG SUV"),
                v("Pure Plus S Diesel", "Diesel", "6-Speed MT", "₹10.57 Lakh", "₹13.10 Lakh", "23.23 km/l", "1.5L Revotorq Diesel", "High-torque highway cruiser with 208 mm clearance"),
                v("Creative", "Turbo Petrol", "6-Speed MT", "₹10.22 Lakh", "₹12.67 Lakh", "17.44 km/l", "1.2L Revotron Turbo Petrol", "360° surround view camera, 10.25-inch display & alloys"),
                v("Fearless Plus S DCA", "Turbo Petrol", "7-Speed DCA", "₹13.85 Lakh", "₹17.10 Lakh", "17.01 km/l", "1.2L Revotron Turbo Petrol", "7-speed dual-clutch auto, ventilated seats & JBL 9-speaker sound"),
                v("Fearless Plus S Diesel AMT", "Diesel", "6-Speed AMT", "₹14.57 Lakh", "₹17.96 Lakh", "24.08 km/l", "1.5L Revotorq Diesel", "Top diesel automatic with panoramic sunroof & connected tech")
            ]
        },

        "maruti-suzuki-brezza": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Pearl Arctic White", "#f3f4f6"),
                c("Splendid Silver", "#bcc2ca"),
                c("Magma Grey", "#555961"),
                c("Sizzling Red", "#c61e28"),
                c("Brave Khaki", "#585643"),
                c("Exuberant Blue", "#1c4a8c"),
                c("Sizzling Red / Midnight Black Roof", "#c61e28", "#15171c")
            ],
            variants: [
                v("LXi", "Petrol", "5-Speed MT", "₹7.55 Lakh", "₹9.03 Lakh", "19.96 km/l", "1.5L K15C Smart Hybrid Petrol", "6 airbags, ESP, hill-hold assist & halogen projectors"),
                v("LXi CNG", "CNG", "5-Speed MT", "₹8.45 Lakh", "₹10.12 Lakh", "26.90 km/kg", "1.5L K15C S-CNG", "Proven 1.5L 4-cylinder S-CNG SUV"),
                v("VXi", "Petrol", "5-Speed MT", "₹8.70 Lakh", "₹10.41 Lakh", "19.96 km/l", "1.5L K15C Smart Hybrid Petrol", "7-inch SmartPlay Studio & automatic climate control"),
                v("VXi AT", "Petrol", "6-Speed AT", "₹10.15 Lakh", "₹12.55 Lakh", "21.09 km/l", "1.5L K15C Smart Hybrid Petrol", "6-speed torque converter automatic with paddle shifters"),
                v("ZXi", "Petrol", "5-Speed MT", "₹10.05 Lakh", "₹11.92 Lakh", "19.96 km/l", "1.5L K15C Smart Hybrid Petrol", "Electric sunroof, dual LED projectors & cruise control"),
                v("ZXi AT", "Petrol", "6-Speed AT", "₹11.55 Lakh", "₹14.30 Lakh", "21.09 km/l", "1.5L K15C Smart Hybrid Petrol", "Sunroof automatic with connected Suzuki Connect"),
                v("ZXi Plus", "Petrol", "5-Speed MT", "₹11.31 Lakh", "₹13.93 Lakh", "19.96 km/l", "1.5L K15C Smart Hybrid Petrol", "Head-Up Display, 360° camera & 9-inch SmartPlay Pro+"),
                v("ZXi Plus AT DT", "Petrol", "6-Speed AT", "₹13.76 Lakh", "₹16.97 Lakh", "21.09 km/l", "1.5L K15C Smart Hybrid Petrol", "Flagship dual-tone automatic with Arkamys sound & ambient light")
            ]
        },

        "maruti-suzuki-fronx": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Nexa Blue (Celestial)", "#1c427a"),
                c("Arctic White", "#f2f3f5"),
                c("Splendid Silver", "#bac1c9"),
                c("Grandeur Grey", "#555a62"),
                c("Earthen Brown", "#644b3c"),
                c("Opulent Red", "#a41a24"),
                c("Bluish Black", "#151921"),
                c("Opulent Red / Bluish Black Roof", "#a41a24", "#151921")
            ],
            variants: [
                v("Sigma", "Petrol", "5-Speed MT", "₹6.95 Lakh", "₹8.38 Lakh", "21.79 km/l", "1.2L DualJet Petrol", "Coupé crossover stance with projector lamps & auto AC"),
                v("Sigma CNG", "CNG", "5-Speed MT", "₹7.99 Lakh", "₹9.61 Lakh", "28.51 km/kg", "1.2L DualJet S-CNG", "NEXA crossover efficiency with S-CNG"),
                v("Delta", "Petrol", "5-Speed MT", "₹7.50 Lakh", "₹9.00 Lakh", "21.79 km/l", "1.2L DualJet Petrol", "7-inch SmartPlay Pro & electrically folding ORVMs"),
                v("Delta Plus AMT", "Petrol", "5-Speed AMT", "₹8.45 Lakh", "₹10.15 Lakh", "22.89 km/l", "1.2L DualJet Petrol", "LED multi-reflector headlamps, alloys & 5-speed AMT"),
                v("Delta Plus Turbo", "Turbo Petrol", "5-Speed MT", "₹9.10 Lakh", "₹10.95 Lakh", "21.50 km/l", "1.0L Boosterjet Turbo Petrol", "Peppy 100 PS turbo-petrol entry trim"),
                v("Zeta Turbo", "Turbo Petrol", "5-Speed MT", "₹9.75 Lakh", "₹11.71 Lakh", "21.50 km/l", "1.0L Boosterjet Turbo Petrol", "6 airbags, wireless charger & push-button start"),
                v("Alpha Turbo", "Turbo Petrol", "5-Speed MT", "₹10.66 Lakh", "₹13.13 Lakh", "21.50 km/l", "1.0L Boosterjet Turbo Petrol", "Head-Up Display, 360° camera & 9-inch SmartPlay Pro+"),
                v("Alpha Turbo AT", "Turbo Petrol", "6-Speed AT", "₹12.08 Lakh", "₹14.86 Lakh", "20.10 km/l", "1.0L Boosterjet Turbo Petrol", "Flagship 6-speed torque converter turbo automatic")
            ]
        },

        "kia-seltos": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Glacier White Pearl", "#f3f4f6"),
                c("Pewter Olive", "#5c604e"),
                c("Imperial Blue", "#1c3f73"),
                c("Frost Blue", "#7e9fb5"),
                c("Aurora Black Pearl", "#14161b"),
                c("Matte Graphite", "#454950"),
                c("Magma Red / Aurora Black", "#b91e28", "#14161b")
            ],
            variants: [
                v("HTE 1.5 Petrol", "Petrol", "6-Speed MT", "₹11.00 Lakh", "₹13.92 Lakh", "16.50 km/l", "1.5L Smartstream Petrol", "6 airbags, all-wheel disc brakes & digital cluster"),
                v("HTE (O) 1.5 Petrol", "Petrol", "6-Speed MT", "₹12.25 Lakh", "₹15.47 Lakh", "16.50 km/l", "1.5L Smartstream Petrol", "8-inch touchscreen, Bluetooth & rear camera"),
                v("HTK 1.5 Petrol", "Petrol", "6-Speed MT", "₹13.20 Lakh", "₹16.70 Lakh", "16.50 km/l", "1.5L Smartstream Petrol", "Smart key push-start, front parking sensors & projector fogs"),
                v("HTK (O) 1.5 Diesel", "Diesel", "6-Speed MT", "₹14.25 Lakh", "₹18.05 Lakh", "19.40 km/l", "1.5L CRDi VGT Diesel", "Panoramic sunroof & highway diesel efficiency"),
                v("HTX 1.5 Petrol iVT", "Petrol", "iVT Automatic", "₹15.60 Lakh", "₹19.77 Lakh", "16.80 km/l", "1.5L Smartstream Petrol", "Dual-zone climate control, Crown Jewel LEDs & 10.25-inch screen"),
                v("HTX (A) Diesel AT", "Diesel", "6-Speed AT", "₹16.70 Lakh", "₹21.13 Lakh", "17.80 km/l", "1.5L CRDi VGT Diesel", "6-speed torque converter diesel automatic with panoramic roof"),
                v("GTX Plus Turbo DCT", "Turbo Petrol", "7-Speed DCT", "₹19.45 Lakh", "₹24.57 Lakh", "16.80 km/l", "1.5L T-GDi Turbo Petrol", "160 PS turbo DCT with Level 2 ADAS, 360° camera & Bose sound"),
                v("X-Line Diesel AT", "Diesel", "6-Speed AT", "₹20.19 Lakh", "₹26.96 Lakh", "17.80 km/l", "1.5L CRDi VGT Diesel", "Matte Graphite finish, 18-inch alloys & full ADAS suite")
            ]
        },

        "kia-sonet": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Glacier White Pearl", "#f2f3f5"),
                c("Pewter Olive", "#5e624e"),
                c("Imperial Blue", "#1c3e73"),
                c("Magma Red", "#be1e28"),
                c("Gravity Grey", "#595e66"),
                c("Aurora Black Pearl", "#14161b"),
                c("Matte Graphite", "#454950")
            ],
            variants: [
                v("HTE 1.2 Petrol", "Petrol", "5-Speed MT", "₹7.45 Lakh", "₹8.97 Lakh", "18.40 km/l", "1.2L Smartstream Petrol", "6 airbags standard, ESC, VSM & hill-assist"),
                v("HTE (O) 1.2 Petrol", "Petrol", "5-Speed MT", "₹7.88 Lakh", "₹9.48 Lakh", "18.40 km/l", "1.2L Smartstream Petrol", "Electric sunroof & semi-leatherette seats"),
                v("HTK (O) 1.2 Petrol", "Petrol", "5-Speed MT", "₹8.90 Lakh", "₹10.70 Lakh", "18.40 km/l", "1.2L Smartstream Petrol", "8-inch touchscreen, connected DRLs & auto AC"),
                v("HTK Plus 1.0 Turbo iMT", "Turbo Petrol", "6-Speed iMT", "₹9.28 Lakh", "₹11.15 Lakh", "18.70 km/l", "1.0L T-GDi Turbo Petrol", "Clutchless 6-speed iMT with 120 PS turbo power"),
                v("HTK Plus 1.5 Diesel", "Diesel", "6-Speed MT", "₹9.35 Lakh", "₹11.22 Lakh", "24.10 km/l", "1.5L CRDi Diesel", "Class-leading diesel fuel efficiency & sunroof"),
                v("HTX Turbo DCT", "Turbo Petrol", "7-Speed DCT", "₹11.55 Lakh", "₹14.35 Lakh", "18.20 km/l", "1.0L T-GDi Turbo Petrol", "Ventilated seats, Crown Jewel LED headlamps & 7DCT"),
                v("GTX Plus Diesel AT", "Diesel", "6-Speed AT", "₹13.70 Lakh", "₹17.01 Lakh", "19.00 km/l", "1.5L CRDi Diesel", "Level 1 ADAS, 360° camera, Bose 7-speaker sound & 6AT"),
                v("X-Line Turbo DCT", "Turbo Petrol", "7-Speed DCT", "₹14.18 Lakh", "₹17.06 Lakh", "18.20 km/l", "1.0L T-GDi Turbo Petrol", "Matte Graphite exterior, Sage Green cabin & 10-way ADAS")
            ]
        },

        "maruti-suzuki-grand-vitara": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Nexa Blue", "#1c3f77"),
                c("Grandeur Grey", "#555a61"),
                c("Splendid Silver", "#bac1c9"),
                c("Arctic White", "#f2f3f5"),
                c("Opulent Red", "#a41a24"),
                c("Chestnut Brown", "#5a4134"),
                c("Midnight Black", "#15171d")
            ],
            variants: [
                v("Sigma Mild Hybrid", "Petrol", "5-Speed MT", "₹10.77 Lakh", "₹13.35 Lakh", "21.11 km/l", "1.5L K15C Smart Hybrid", "Auto AC, push-button start & dual-tone cabin"),
                v("Delta Mild Hybrid", "Petrol", "5-Speed MT", "₹12.10 Lakh", "₹14.95 Lakh", "21.11 km/l", "1.5L K15C Smart Hybrid", "7-inch SmartPlay Pro, cruise control & reverse camera"),
                v("Delta CNG", "CNG", "5-Speed MT", "₹13.05 Lakh", "₹16.10 Lakh", "26.60 km/kg", "1.5L K15C S-CNG", "Mid-size SUV practicality with factory S-CNG"),
                v("Zeta Mild Hybrid AT", "Petrol", "6-Speed AT", "₹15.30 Lakh", "₹18.90 Lakh", "20.58 km/l", "1.5L K15C Smart Hybrid", "6 airbags, 9-inch Pro+, paddle shifters & Arkamys sound"),
                v("Zeta CNG", "CNG", "5-Speed MT", "₹14.80 Lakh", "₹18.23 Lakh", "26.60 km/kg", "1.5L K15C S-CNG", "6 airbags, 9-inch infotainment & alloy wheels with CNG"),
                v("Zeta Plus Strong Hybrid", "Strong Hybrid", "e-CVT", "₹16.70 Lakh", "₹20.56 Lakh", "27.97 km/l", "1.5L Intelligent Electric Hybrid", "Self-charging EV-mode hybrid delivering 27.97 km/l"),
                v("Alpha AllGrip AWD", "Petrol", "5-Speed MT", "₹17.15 Lakh", "₹22.05 Lakh", "19.38 km/l", "1.5L Smart Hybrid AWD", "Suzuki AllGrip 4x4 modes + panoramic sunroof"),
                v("Alpha Plus Strong Hybrid DT", "Strong Hybrid", "e-CVT", "₹19.77 Lakh", "₹24.32 Lakh", "27.97 km/l", "1.5L Intelligent Electric Hybrid", "Flagship hybrid with HUD, ventilated seats & 360° camera")
            ]
        },

        "toyota-urban-cruiser-hyryder": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Cafe White", "#f2f3f5"),
                c("Enticing Silver", "#bcc2ca"),
                c("Sportin Red", "#b81d27"),
                c("Gaming Grey", "#545961"),
                c("Cave Black", "#15171d"),
                c("Speedy Blue", "#1c54a6"),
                c("Cafe White / Midnight Black Roof", "#f2f3f5", "#15171d")
            ],
            variants: [
                v("S Neo Drive", "Petrol", "5-Speed MT", "₹12.82 Lakh", "₹16.47 Lakh", "21.12 km/l", "1.5L Neo Drive Mild Hybrid", "7-inch Smart Playcast, cruise control & Toyota warranty"),
                v("S E-CNG", "CNG", "5-Speed MT", "₹13.85 Lakh", "₹17.56 Lakh", "26.60 km/kg", "1.5L E-CNG", "Efficient bi-fuel CNG mid-size SUV"),
                v("G Neo Drive AT", "Petrol", "6-Speed AT", "₹15.85 Lakh", "₹19.85 Lakh", "20.58 km/l", "1.5L Neo Drive Mild Hybrid", "6 airbags, panoramic sunroof & 9-inch infotainment"),
                v("S Strong Hybrid", "Strong Hybrid", "e-CVT", "₹17.45 Lakh", "₹22.03 Lakh", "27.97 km/l", "1.5L Self-Charging Hybrid", "Entry self-charging EV-hybrid with 27.97 km/l"),
                v("G Strong Hybrid", "Strong Hybrid", "e-CVT", "₹18.85 Lakh", "₹24.10 Lakh", "27.97 km/l", "1.5L Self-Charging Hybrid", "Panoramic sunroof, ambient light & Arkamys sound"),
                v("V Neo Drive AWD", "Petrol", "5-Speed MT", "₹17.54 Lakh", "₹22.45 Lakh", "19.39 km/l", "1.5L Neo Drive AWD", "All-wheel drive traction modes + 360° camera"),
                v("V Strong Hybrid DT", "Strong Hybrid", "e-CVT", "₹20.19 Lakh", "₹26.04 Lakh", "27.97 km/l", "1.5L Self-Charging Hybrid", "Flagship dual-tone hybrid with HUD & ventilated seats")
            ]
        },

        "mahindra-xuv-3xo": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Citrine Yellow", "#d4af2a"),
                c("Deep Forest", "#1e3d32"),
                c("Dune Beige", "#b8a88e"),
                c("Everest White", "#f2f3f5"),
                c("Galaxy Grey", "#5b616a"),
                c("Nebula Blue", "#24436b"),
                c("Stealth Black", "#15171c"),
                c("Tango Red", "#be1e28")
            ],
            variants: [
                v("MX1", "Turbo Petrol", "6-Speed MT", "₹7.79 Lakh", "₹9.56 Lakh", "18.89 km/l", "1.2L mStallion TCMPFi Petrol", "6 airbags, ESP, all-4 disc brakes & bi-halogen projectors"),
                v("MX2 Pro", "Turbo Petrol", "6-Speed MT", "₹8.99 Lakh", "₹10.95 Lakh", "18.89 km/l", "1.2L mStallion TCMPFi Petrol", "Single-pane electric sunroof & remote keyless entry"),
                v("MX3", "Turbo Petrol", "6-Speed MT", "₹9.69 Lakh", "₹11.80 Lakh", "18.89 km/l", "1.2L mStallion TCMPFi Petrol", "10.25-inch touchscreen, wireless charger & cruise control"),
                v("AX5", "Turbo Petrol", "6-Speed MT", "₹10.99 Lakh", "₹13.35 Lakh", "18.89 km/l", "1.2L mStallion TCMPFi Petrol", "Dual 10.25-inch HD screens, dual-zone AC & Adrenox tech"),
                v("AX5 L AT", "TGDi Petrol", "6-Speed AT", "₹13.49 Lakh", "₹16.45 Lakh", "18.20 km/l", "1.2L TGDi Direct Injection", "130 PS TGDi turbo with Level 2 ADAS & 360° camera"),
                v("AX7 Diesel", "Diesel", "6-Speed MT", "₹13.69 Lakh", "₹16.70 Lakh", "20.60 km/l", "1.5L CRDe Diesel", "Panoramic Skyroof, Harman Kardon 7-speaker sound & leatherette"),
                v("AX7 L TGDi AT", "TGDi Petrol", "6-Speed AT", "₹15.49 Lakh", "₹18.55 Lakh", "18.20 km/l", "1.2L TGDi Direct Injection", "Flagship panoramic Skyroof, Level 2 ADAS & blind view monitor")
            ]
        },

        "mahindra-xuv700": {
            status: "On Sale (India)",
            seating: "5 / 6 / 7 Seater",
            colors: [
                c("Everest White", "#f3f4f6"),
                c("Midnight Black", "#141820"),
                c("Dazzling Silver", "#bfc5cd"),
                c("Red Rage", "#a81d27"),
                c("Electric Blue", "#1c4a8d")
            ],
            variants: [
                v("MX 5-Seater", "Turbo Petrol", "6-Speed MT", "₹13.66 Lakh", "₹17.46 Lakh", "13.00 km/l", "2.0L mStallion Turbo Petrol", "200 PS 5-seater with 8-inch infotainment & digital cluster"),
                v("AX3 5-Seater", "Diesel", "6-Speed MT", "₹16.39 Lakh", "₹20.45 Lakh", "16.50 km/l", "2.2L mHawk Diesel", "Dual 10.25-inch Adrenox screens & wireless CarPlay"),
                v("AX5 7-Seater", "Diesel", "6-Speed MT", "₹18.39 Lakh", "₹22.95 Lakh", "16.50 km/l", "2.2L mHawk Diesel", "Panoramic Skyroof, 7-seat versatility & curtain airbags"),
                v("AX7 7-Seater AT", "Turbo Petrol", "6-Speed AT", "₹21.49 Lakh", "₹26.85 Lakh", "13.00 km/l", "2.0L mStallion Turbo Petrol", "Level 2 ADAS, dual-zone climate & 18-inch diamond-cut alloys"),
                v("AX7 L Diesel AT AWD", "Diesel", "6-Speed AT", "₹26.18 Lakh", "₹32.32 Lakh", "15.00 km/l", "2.2L mHawk Diesel AWD", "Flagship AWD with Sony 12-speaker 3D sound, 360° camera & ventilated seats")
            ]
        },

        "mahindra-xuv-7xo": {
            status: "On Sale (India · 2026 Facelift)",
            seating: "6 / 7 Seater",
            colors: [
                c("Everest White", "#f3f4f6"),
                c("Stealth Black", "#17181d"),
                c("Galaxy Grey", "#5a6069"),
                c("Desert Myst", "#b7a487"),
                c("Ruby Velvet", "#7a1d2a"),
                c("Nebula Blue", "#23436b"),
                c("Midnight Black", "#12151c")
            ],
            variants: [
                v("AX Petrol", "Turbo Petrol", "6-Speed MT", "₹13.99 Lakh", "₹18.21 Lakh", "12.50 km/l", "2.0L mStallion Turbo Petrol", "2026 refreshed entry SUV with updated cockpit & LED lighting"),
                v("AX Diesel", "Diesel", "6-Speed MT", "₹15.36 Lakh", "₹19.91 Lakh", "14.50 km/l", "2.2L mHawk CRDe Diesel", "182 PS / 420 Nm diesel manual with 7-seat option"),
                v("AX3 AT", "Turbo Petrol", "6-Speed AT", "₹17.10 Lakh", "₹21.95 Lakh", "12.00 km/l", "2.0L mStallion Turbo Petrol", "Multi-display digital dash & automatic transmission"),
                v("AX5 Diesel AT", "Diesel", "6-Speed AT", "₹19.45 Lakh", "₹24.65 Lakh", "14.00 km/l", "2.2L mHawk CRDe Diesel", "Panoramic Skyroof, connected tech & 450 Nm torque"),
                v("AX7", "Diesel", "6-Speed AT", "₹21.65 Lakh", "₹27.38 Lakh", "14.00 km/l", "2.2L mHawk CRDe Diesel", "Level 2 ADAS, memory driver seat & dual-zone climate"),
                v("AX7 T", "Diesel", "6-Speed AT", "₹23.85 Lakh", "₹30.10 Lakh", "13.50 km/l", "2.2L mHawk CRDe Diesel", "Touring & Tech pack with enhanced driver assistance"),
                v("AX7 L Diesel AWD AT", "Diesel", "6-Speed AT", "₹25.94 Lakh", "₹33.17 Lakh", "13.00 km/l", "2.2L mHawk CRDe Diesel AWD", "Flagship 6/7-seater luxury AWD with ventilated seats & premium audio")
            ]
        },

        "mahindra-scorpio-n": {
            status: "On Sale (India)",
            seating: "6 / 7 Seater",
            colors: [
                c("Everest White", "#f3f4f6"),
                c("Galaxy Grey", "#5a6069"),
                c("Deep Forest", "#1e3d32"),
                c("Stealth Black", "#15171c"),
                c("Red Rage", "#a81d27")
            ],
            variants: [
                v("Z2 Petrol", "Turbo Petrol", "6-Speed MT", "₹13.69 Lakh", "₹17.09 Lakh", "11.50 km/l", "2.0L mStallion Turbo Petrol", "200 PS body-on-frame SUV with rear AC vents & LED tails"),
                v("Z4 Diesel", "Diesel", "6-Speed MT", "₹15.65 Lakh", "₹19.42 Lakh", "14.50 km/l", "2.2L mHawk Diesel", "8-inch touchscreen, cruise control & hill-hold"),
                v("Z6 Diesel", "Diesel", "6-Speed MT", "₹17.15 Lakh", "₹21.37 Lakh", "14.50 km/l", "2.2L mHawk Diesel", "Electric sunroof, Adrenox connected tech & Zip/Zap/Zoom modes"),
                v("Z8 Select Diesel AT", "Diesel", "6-Speed AT", "₹19.40 Lakh", "₹24.65 Lakh", "13.80 km/l", "2.2L mHawk Diesel", "6 airbags, dual-zone AC & coffee-black leatherette"),
                v("Z8 L Diesel 4XPLOR AT", "Diesel", "6-Speed AT", "₹25.49 Lakh", "₹32.13 Lakh", "13.00 km/l", "2.2L mHawk Diesel 4WD", "4XPLOR terrain 4WD, Sony 12-speaker 3D sound & 6-seat option")
            ]
        },

        "mahindra-thar": {
            status: "On Sale (India)",
            seating: "4 Seater",
            colors: [
                c("Stealth Black", "#15171c"),
                c("Everest White", "#f2f3f5"),
                c("Tango Red", "#be1e28"),
                c("Deep Forest", "#1e3d32"),
                c("Battleship Grey", "#6d747d"),
                c("Galaxy Grey", "#555a62"),
                c("Jeans Blue", "#2b4d78")
            ],
            variants: [
                v("AXT RWD Diesel", "Diesel", "6-Speed MT", "₹10.32 Lakh", "₹13.09 Lakh", "15.00 km/l", "1.5L mHawk Diesel", "Iconic 3-door RWD off-roader with ESP & hard-top"),
                v("LXT RWD Petrol AT", "Turbo Petrol", "6-Speed AT", "₹13.85 Lakh", "₹17.26 Lakh", "11.50 km/l", "2.0L mStallion Turbo Petrol", "City-friendly automatic with 18-inch alloys & touchscreen"),
                v("LXT 4WD Diesel MT", "Diesel", "6-Speed MT", "₹15.68 Lakh", "₹19.65 Lakh", "13.50 km/l", "2.2L mHawk Diesel 4x4", "Low-range 4x4 transfer case & mechanical locking diff"),
                v("ZXT 4WD Diesel AT", "Diesel", "6-Speed AT", "₹17.60 Lakh", "₹22.10 Lakh", "12.50 km/l", "2.2L mHawk Diesel 4x4", "Top 4x4 automatic trail rig with adventure telemetry")
            ]
        },

        "honda-city": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Platinum White Pearl", "#f3f4f6"),
                c("Obsidian Blue Pearl", "#1c2f4f"),
                c("Radiant Red Metallic", "#a61c28"),
                c("Meteoroid Grey Metallic", "#555a63"),
                c("Lunar Silver Metallic", "#bfc5cd"),
                c("Crystal Black Pearl", "#14161b")
            ],
            variants: [
                v("SV", "Petrol", "6-Speed MT", "₹12.00 Lakh", "₹15.10 Lakh", "17.80 km/l", "1.5L i-VTEC Petrol", "8-inch touchscreen, 4 airbags/6 airbags & LED tail lamps"),
                v("V", "Petrol", "6-Speed MT", "₹13.25 Lakh", "₹16.65 Lakh", "17.80 km/l", "1.5L i-VTEC Petrol", "Honda Sensing ADAS, LaneWatch camera & push-button start"),
                v("V CVT", "Petrol", "CVT Automatic", "₹14.50 Lakh", "₹18.20 Lakh", "18.40 km/l", "1.5L i-VTEC Petrol", "Smooth CVT with paddle shifters & full ADAS"),
                v("VX CVT", "Petrol", "CVT Automatic", "₹15.85 Lakh", "₹19.85 Lakh", "18.40 km/l", "1.5L i-VTEC Petrol", "Electric sunroof, wireless charger & 6 airbags"),
                v("ZX", "Petrol", "6-Speed MT", "₹15.65 Lakh", "₹19.60 Lakh", "17.80 km/l", "1.5L i-VTEC Petrol", "Full LED headlamps, leatherette interior & Honda Connect"),
                v("ZX Plus CVT", "Petrol", "CVT Automatic", "₹16.85 Lakh", "₹20.54 Lakh", "18.40 km/l", "1.5L i-VTEC Petrol", "Top petrol CVT with ambient lighting & rear sunshade"),
                v("ZX Plus e:HEV Hybrid", "Strong Hybrid", "e-CVT", "₹21.36 Lakh", "₹26.48 Lakh", "27.20 km/l", "1.5L Atkinson e:HEV Hybrid", "Flagship self-charging hybrid with 27.2 km/l efficiency")
            ]
        },

        "maruti-suzuki-dzire": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Arctic White", "#f3f4f6"),
                c("Gallant Red", "#b81d28"),
                c("Alluring Blue", "#23538c"),
                c("Nutmeg Brown", "#5e4334"),
                c("Magma Grey", "#555961"),
                c("Splendid Silver", "#bcc2ca"),
                c("Bluish Black", "#151921")
            ],
            variants: [
                v("LXi", "Petrol", "5-Speed MT", "₹6.34 Lakh", "₹7.70 Lakh", "24.79 km/l", "1.2L Z-Series 3-Cyl Petrol", "5-star Global NCAP rating, 6 airbags & ESP standard"),
                v("VXi", "Petrol", "5-Speed MT", "₹7.30 Lakh", "₹8.85 Lakh", "24.79 km/l", "1.2L Z-Series 3-Cyl Petrol", "7-inch SmartPlay Pro & rear AC vents"),
                v("VXi AMT", "Petrol", "5-Speed AMT", "₹7.75 Lakh", "₹9.39 Lakh", "25.71 km/l", "1.2L Z-Series 3-Cyl Petrol", "Effortless city sedan automatic"),
                v("VXi CNG", "CNG", "5-Speed MT", "₹8.21 Lakh", "₹9.94 Lakh", "36.47 km/kg", "1.2L Z-Series S-CNG", "Highest-efficiency compact sedan CNG"),
                v("ZXi", "Petrol", "5-Speed MT", "₹8.31 Lakh", "₹10.05 Lakh", "24.79 km/l", "1.2L Z-Series 3-Cyl Petrol", "LED crystal vision headlamps, wireless charger & alloys"),
                v("ZXi AMT", "Petrol", "5-Speed AMT", "₹8.76 Lakh", "₹10.59 Lakh", "25.71 km/l", "1.2L Z-Series 3-Cyl Petrol", "LED headlights, push-button start & AMT"),
                v("ZXi Plus", "Petrol", "5-Speed MT", "₹8.99 Lakh", "₹10.87 Lakh", "24.79 km/l", "1.2L Z-Series 3-Cyl Petrol", "Electric sunroof, 360° camera & 9-inch SmartPlay Pro+"),
                v("ZXi Plus AMT", "Petrol", "5-Speed AMT", "₹9.44 Lakh", "₹11.41 Lakh", "25.71 km/l", "1.2L Z-Series 3-Cyl Petrol", "Flagship automatic sedan with sunroof & 360° camera")
            ]
        },

        "honda-amaze": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Platinum White Pearl", "#f3f4f6"),
                c("Obsidian Blue Pearl", "#1c2f4f"),
                c("Radiant Red Metallic", "#a61c28"),
                c("Meteoroid Grey Metallic", "#555a63"),
                c("Lunar Silver Metallic", "#bfc5cd"),
                c("Golden Brown Metallic", "#6b553f"),
                c("Crystal Black Pearl", "#14161b")
            ],
            variants: [
                v("V", "Petrol", "5-Speed MT", "₹7.65 Lakh", "₹9.40 Lakh", "18.65 km/l", "1.2L 4-Cyl i-VTEC Petrol", "6 airbags, LED projector headlamps & 8-inch touchscreen"),
                v("V CVT", "Petrol", "CVT Automatic", "₹8.70 Lakh", "₹10.66 Lakh", "19.46 km/l", "1.2L 4-Cyl i-VTEC Petrol", "Smooth CVT with paddle shifters & 416L boot"),
                v("VX", "Petrol", "5-Speed MT", "₹8.65 Lakh", "₹10.55 Lakh", "18.65 km/l", "1.2L 4-Cyl i-VTEC Petrol", "LaneWatch blind-spot camera, wireless charger & auto AC"),
                v("VX CVT", "Petrol", "CVT Automatic", "₹9.50 Lakh", "₹11.45 Lakh", "19.46 km/l", "1.2L 4-Cyl i-VTEC Petrol", "Remote engine start & connected Honda Connect"),
                v("ZX", "Petrol", "5-Speed MT", "₹9.60 Lakh", "₹11.48 Lakh", "18.65 km/l", "1.2L 4-Cyl i-VTEC Petrol", "Honda Sensing ADAS suite & dual-tone 15-inch alloys"),
                v("ZX CVT", "Petrol", "CVT Automatic", "₹10.00 Lakh", "₹11.99 Lakh", "19.46 km/l", "1.2L 4-Cyl i-VTEC Petrol", "Flagship ADAS compact sedan with CVT")
            ]
        },

        "volkswagen-virtus": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Wild Cherry Red", "#9e1925"),
                c("Curcuma Yellow", "#d6a425"),
                c("Rising Blue Metallic", "#1d4f91"),
                c("Lava Blue", "#1c334f"),
                c("Carbon Steel Grey", "#484d55"),
                c("Reflex Silver", "#c1c6ce"),
                c("Candy White", "#f3f4f6")
            ],
            variants: [
                v("Comfortline", "Turbo Petrol", "6-Speed MT", "₹10.71 Lakh", "₹13.43 Lakh", "20.80 km/l", "1.0L TSI Turbo Petrol", "5-star Global NCAP body, LED headlamps & 7-inch touch"),
                v("Highline", "Turbo Petrol", "6-Speed MT", "₹13.45 Lakh", "₹16.91 Lakh", "20.80 km/l", "1.0L TSI Turbo Petrol", "10-inch touchscreen, wireless CarPlay & auto AC"),
                v("Highline Plus AT", "Turbo Petrol", "6-Speed AT", "₹13.85 Lakh", "₹17.40 Lakh", "18.45 km/l", "1.0L TSI Turbo Petrol", "6-speed torque converter automatic & digital cockpit"),
                v("GT Line AT", "Turbo Petrol", "6-Speed AT", "₹14.30 Lakh", "₹17.95 Lakh", "18.45 km/l", "1.0L TSI Turbo Petrol", "Blacked-out sporty GT styling with 17-inch alloys"),
                v("Topline AT", "Turbo Petrol", "6-Speed AT", "₹15.10 Lakh", "₹18.96 Lakh", "18.45 km/l", "1.0L TSI Turbo Petrol", "6 airbags, ventilated front seats & electric sunroof"),
                v("GT Plus DSG", "Turbo Petrol", "7-Speed DSG", "₹18.80 Lakh", "₹23.62 Lakh", "19.62 km/l", "1.5L TSI EVO ACT Petrol", "150 PS 4-cyl turbo with Active Cylinder Tech & 7-speed DSG"),
                v("GT Plus Sport DSG", "Turbo Petrol", "7-Speed DSG", "₹19.20 Lakh", "₹24.06 Lakh", "19.62 km/l", "1.5L TSI EVO ACT Petrol", "Flagship performance sedan with red brake calipers & black roof")
            ]
        },

        "skoda-slavia": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Crystal Blue", "#235c9c"),
                c("Tornado Red", "#c01d28"),
                c("Carbon Steel", "#4a4f57"),
                c("Brilliant Silver", "#c2c7cf"),
                c("Candy White", "#f3f4f6"),
                c("Carbon Steel Matte", "#3b3f46")
            ],
            variants: [
                v("Classic", "Turbo Petrol", "6-Speed MT", "₹10.00 Lakh", "₹12.13 Lakh", "20.32 km/l", "1.0L TSI Turbo Petrol", "6 airbags standard, 5-star Global NCAP & 179 mm ground clearance"),
                v("Classic Plus", "Turbo Petrol", "6-Speed MT", "₹11.20 Lakh", "₹13.79 Lakh", "20.32 km/l", "1.0L TSI Turbo Petrol", "Upgraded comfort & Skoda safety suite"),
                v("Signature AT", "Turbo Petrol", "6-Speed AT", "₹13.95 Lakh", "₹17.45 Lakh", "18.73 km/l", "1.0L TSI Turbo Petrol", "10-inch touchscreen, cruise control & 16-inch alloys"),
                v("Sportline AT", "Turbo Petrol", "6-Speed AT", "₹14.35 Lakh", "₹17.95 Lakh", "18.73 km/l", "1.0L TSI Turbo Petrol", "Blacked-out exterior pack, sunroof & LED headlamps"),
                v("Prestige 1.5 DSG", "Turbo Petrol", "7-Speed DSG", "₹15.90 Lakh", "₹19.87 Lakh", "19.34 km/l", "1.5L TSI EVO Petrol", "150 PS DSG with ventilated powered seats & subwoofer"),
                v("Monte Carlo 1.5 DSG", "Turbo Petrol", "7-Speed DSG", "₹17.25 Lakh", "₹21.61 Lakh", "19.34 km/l", "1.5L TSI EVO Petrol", "Flagship Monte Carlo red-black cabin & 150 PS DSG")
            ]
        },

        "hyundai-verna": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Abyss Black Pearl", "#14161b"),
                c("Atlas White", "#f3f4f6"),
                c("Fiery Red", "#ca1d27"),
                c("Starry Night", "#1f2e47"),
                c("Titan Grey", "#575c64"),
                c("Tellurian Brown", "#5a463a")
            ],
            variants: [
                v("HX 2 (EX)", "Petrol", "6-Speed MT", "₹10.99 Lakh", "₹13.61 Lakh", "18.60 km/l", "1.5L MPi Petrol", "6 airbags, Horizon LED positioning lamp & digital cluster"),
                v("HX 4 (S)", "Petrol", "6-Speed MT", "₹12.25 Lakh", "₹15.22 Lakh", "18.60 km/l", "1.5L MPi Petrol", "Electric sunroof, LED headlamps & 8-inch touchscreen"),
                v("HX 6 (SX)", "Petrol", "6-Speed MT", "₹13.15 Lakh", "₹16.36 Lakh", "18.60 km/l", "1.5L MPi Petrol", "64-color ambient lighting, wireless charger & alloys"),
                v("HX 6 Plus iVT", "Petrol", "iVT Automatic", "₹13.75 Lakh", "₹17.11 Lakh", "19.60 km/l", "1.5L MPi Petrol", "Smooth iVT automatic with paddle shifters"),
                v("HX 8 Turbo", "Turbo Petrol", "6-Speed MT", "₹14.80 Lakh", "₹18.42 Lakh", "20.00 km/l", "1.5L Turbo GDi Petrol", "160 PS segment-leading turbo-petrol performance"),
                v("HX 10 Turbo DCT", "Turbo Petrol", "7-Speed DCT", "₹17.10 Lakh", "₹21.22 Lakh", "20.60 km/l", "1.5L Turbo GDi Petrol", "Flagship 160 PS DCT with Level 2 ADAS, heated/ventilated seats & Bose")
            ]
        },

        "toyota-innova-crysta": {
            status: "On Sale (India)",
            seating: "7 / 8 Seater",
            colors: [
                c("Super White", "#f4f4f6"),
                c("Platinum White Pearl", "#eceef1"),
                c("Silver Metallic", "#bfc5cd"),
                c("Avant-Bronze Metallic", "#726552"),
                c("Attitude Black", "#15171c")
            ],
            variants: [
                v("GX 7-Seater", "Diesel", "5-Speed MT", "₹19.95 Lakh", "₹24.76 Lakh", "12.50 km/l", "2.4L GD Turbo Diesel", "Body-on-frame reliability with 8-inch touchscreen & 7/8 seats"),
                v("GX Plus 7-Seater", "Diesel", "5-Speed MT", "₹21.41 Lakh", "₹26.75 Lakh", "12.50 km/l", "2.4L GD Turbo Diesel", "Diamond-cut alloys, rear camera & auto fold mirrors"),
                v("VX 7-Seater", "Diesel", "5-Speed MT", "₹25.24 Lakh", "₹31.46 Lakh", "12.50 km/l", "2.4L GD Turbo Diesel", "Auto climate control, cruise control & wood-finish cabin"),
                v("ZX 7-Seater", "Diesel", "5-Speed MT", "₹27.10 Lakh", "₹33.74 Lakh", "12.50 km/l", "2.4L GD Turbo Diesel", "7 airbags, powered driver seat & camel tan leather upholstery")
            ]
        },

        "toyota-innova-hycross": {
            status: "On Sale (India)",
            seating: "7 / 8 Seater",
            colors: [
                c("Super White", "#f4f4f6"),
                c("Platinum White Pearl", "#eceef1"),
                c("Silver Metallic", "#bfc5cd"),
                c("Attitude Black Mica", "#14161b"),
                c("Sparkling Black Pearl", "#1c2029"),
                c("Avant-Bronze Metallic", "#726552")
            ],
            variants: [
                v("GX 7-Seater", "Petrol", "CVT Automatic", "₹19.59 Lakh", "₹24.32 Lakh", "14.00 km/l", "2.0L TNGA Petrol", "Spacious monocoque MPV with electric parking brake"),
                v("GX (O) 7-Seater", "Petrol", "CVT Automatic", "₹20.65 Lakh", "₹25.60 Lakh", "14.00 km/l", "2.0L TNGA Petrol", "Dual-zone AC, LED fog lamps & 10.1-inch display"),
                v("VX 7-Seater Hybrid", "Strong Hybrid", "e-CVT", "₹27.60 Lakh", "₹35.82 Lakh", "23.24 km/l", "2.0L Self-Charging Hybrid", "360° camera, 6 airbags & 23.24 km/l hybrid mileage"),
                v("ZX Hybrid", "Strong Hybrid", "e-CVT", "₹30.75 Lakh", "₹39.88 Lakh", "23.24 km/l", "2.0L Self-Charging Hybrid", "Panoramic sunroof, ottoman powered 2nd-row lounge seats"),
                v("ZX (O) Hybrid", "Strong Hybrid", "e-CVT", "₹32.19 Lakh", "₹42.12 Lakh", "23.24 km/l", "2.0L Self-Charging Hybrid", "Flagship hybrid with Toyota Safety Sense ADAS & JBL 9-speaker audio")
            ]
        },

        "maruti-suzuki-ertiga": {
            status: "On Sale (India)",
            seating: "7 Seater",
            colors: [
                c("Pearl Arctic White", "#f3f4f6"),
                c("Splendid Silver", "#bcc2ca"),
                c("Magma Grey", "#555961"),
                c("Auburn Red", "#8f2027"),
                c("Dignity Brown", "#5e4638"),
                c("Midnight Black", "#15171c"),
                c("Oxford Blue", "#1f3e6d")
            ],
            variants: [
                v("LXi (O)", "Petrol", "5-Speed MT", "₹8.95 Lakh", "₹10.77 Lakh", "20.51 km/l", "1.5L K15C Smart Hybrid Petrol", "Projector headlamps, 60:40 split 2nd row & 50:50 3rd row"),
                v("VXi (O)", "Petrol", "5-Speed MT", "₹9.99 Lakh", "₹11.99 Lakh", "20.51 km/l", "1.5L K15C Smart Hybrid Petrol", "Roof-mounted rear AC vents, steering controls & ESP"),
                v("VXi CNG", "CNG", "5-Speed MT", "₹10.97 Lakh", "₹13.15 Lakh", "26.11 km/kg", "1.5L K15C S-CNG", "India's favorite 7-seater CNG family MPV"),
                v("VXi AT", "Petrol", "6-Speed AT", "₹11.34 Lakh", "₹14.15 Lakh", "20.30 km/l", "1.5L K15C Smart Hybrid Petrol", "6-speed torque converter automatic with paddle shifters"),
                v("ZXi (O)", "Petrol", "5-Speed MT", "₹11.07 Lakh", "₹13.70 Lakh", "20.51 km/l", "1.5L K15C Smart Hybrid Petrol", "7-inch SmartPlay Pro, push-button start & alloys"),
                v("ZXi CNG", "CNG", "5-Speed MT", "₹12.05 Lakh", "₹14.40 Lakh", "26.11 km/kg", "1.5L K15C S-CNG", "Top CNG trim with alloy wheels & touchscreen"),
                v("ZXi Plus", "Petrol", "5-Speed MT", "₹11.84 Lakh", "₹14.64 Lakh", "20.51 km/l", "1.5L K15C Smart Hybrid Petrol", "4 airbags, cruise control & auto headlamps"),
                v("ZXi Plus AT", "Petrol", "6-Speed AT", "₹13.19 Lakh", "₹16.30 Lakh", "20.30 km/l", "1.5L K15C Smart Hybrid Petrol", "Flagship 7-seater automatic MPV")
            ]
        },

        "maruti-suzuki-xl6": {
            status: "On Sale (India)",
            seating: "6 Seater (Captain Seats)",
            colors: [
                c("Nexa Blue", "#1c3f77"),
                c("Brave Khaki", "#585643"),
                c("Opulent Red", "#a41a24"),
                c("Grandeur Grey", "#555a61"),
                c("Splendid Silver", "#bac1c9"),
                c("Arctic White", "#f2f3f5")
            ],
            variants: [
                v("Zeta", "Petrol", "5-Speed MT", "₹11.62 Lakh", "₹14.36 Lakh", "20.97 km/l", "1.5L K15C Smart Hybrid Petrol", "Quad LED headlamps, 4 airbags & 2nd-row captain seats"),
                v("Zeta CNG", "CNG", "5-Speed MT", "₹12.61 Lakh", "₹15.57 Lakh", "26.32 km/kg", "1.5L K15C S-CNG", "6-seater NEXA lounge comfort with S-CNG"),
                v("Zeta AT", "Petrol", "6-Speed AT", "₹12.97 Lakh", "₹16.00 Lakh", "20.27 km/l", "1.5L K15C Smart Hybrid Petrol", "6-speed automatic with cruise control & paddle shifters"),
                v("Alpha", "Petrol", "5-Speed MT", "₹12.64 Lakh", "₹15.53 Lakh", "20.97 km/l", "1.5L K15C Smart Hybrid Petrol", "360° camera, leatherette seats & UV-cut glass"),
                v("Alpha Plus", "Petrol", "5-Speed MT", "₹13.25 Lakh", "₹16.26 Lakh", "20.97 km/l", "1.5L K15C Smart Hybrid Petrol", "Ventilated front seats, TPMS & dual-tone alloys"),
                v("Alpha Plus AT", "Petrol", "6-Speed AT", "₹14.68 Lakh", "₹18.09 Lakh", "20.27 km/l", "1.5L K15C Smart Hybrid Petrol", "Flagship 6-seater automatic with ventilated seats & 360° view")
            ]
        },

        "toyota-fortuner": {
            status: "On Sale (India)",
            seating: "7 Seater",
            colors: [
                c("Super White", "#f4f4f6"),
                c("Platinum White Pearl", "#eceef1"),
                c("Attitude Black", "#14161b"),
                c("Phantom Brown", "#4f4036"),
                c("Avant-Garde Bronze", "#706351"),
                c("Sparkling Black Crystal Shine", "#1a1e26")
            ],
            variants: [
                v("4x2 Petrol AT", "Petrol", "6-Speed AT", "₹35.11 Lakh", "₹43.71 Lakh", "10.00 km/l", "2.7L 4-Cyl Petrol", "7-seat full-size SUV with ventilated front seats & 7 airbags"),
                v("4x2 Diesel MT", "Diesel", "6-Speed MT", "₹35.85 Lakh", "₹44.50 Lakh", "14.20 km/l", "2.8L Turbo Diesel", "500 Nm torque / 204 PS highway cruiser"),
                v("Leader Edition 4x2 Diesel", "Diesel", "6-Speed MT / AT", "₹36.60 Lakh", "₹45.43 Lakh", "13.50 km/l", "2.8L Turbo Diesel", "Blacked-out alloys, spoilers & TPMS"),
                v("4x2 Diesel AT", "Diesel", "6-Speed AT", "₹38.09 Lakh", "₹47.20 Lakh", "13.00 km/l", "2.8L Turbo Diesel", "Effortless 6-speed automatic rear-wheel drive"),
                v("4x4 Diesel MT", "Diesel", "6-Speed MT", "₹39.84 Lakh", "₹49.40 Lakh", "12.80 km/l", "2.8L Turbo Diesel 4x4", "Electronic 4WD transfer case & downhill assist"),
                v("Legender 4x4 AT", "Diesel", "6-Speed AT", "₹46.80 Lakh", "₹56.52 Lakh", "12.00 km/l", "2.8L Turbo Diesel 4x4", "Split-LED face, kick-sensor tailgate & JBL 11-speaker sound"),
                v("GR-S 4x4 AT", "Diesel", "6-Speed AT", "₹50.97 Lakh", "₹63.20 Lakh", "12.00 km/l", "2.8L Turbo Diesel 4x4", "Gazoo Racing tuned suspension, GR badging & suede-leather cabin")
            ]
        },

        "kia-carens": {
            status: "On Sale (India)",
            seating: "6 / 7 Seater",
            colors: [
                c("Clear White", "#f3f4f6"),
                c("Imperial Blue", "#1c3f73"),
                c("Pewter Olive", "#5c604e"),
                c("Intense Red", "#b81e28"),
                c("Sparkling Silver", "#bfc5cd"),
                c("Gravity Grey", "#575c64"),
                c("Aurora Black Pearl", "#14161b")
            ],
            variants: [
                v("Premium (O)", "Petrol", "6-Speed MT", "₹11.12 Lakh", "₹13.76 Lakh", "15.70 km/l", "1.5L Smartstream Petrol", "6 airbags standard, all-wheel disc brakes & 1-touch electric tumble"),
                v("HTE (O) Diesel", "Diesel", "6-Speed MT", "₹12.35 Lakh", "₹15.26 Lakh", "21.00 km/l", "1.5L CRDi Diesel", "Roof-diffused rear AC vents & highway diesel economy"),
                v("HTK Plus", "Turbo Petrol", "6-Speed iMT", "₹15.80 Lakh", "₹20.25 Lakh", "16.50 km/l", "1.5L T-GDi Turbo Petrol", "160 PS turbo power, electric sunroof & 8-inch display"),
                v("HTX Diesel AT", "Diesel", "6-Speed AT", "₹18.35 Lakh", "₹23.41 Lakh", "18.00 km/l", "1.5L CRDi Diesel", "LED headlamps, ambient light & smooth 6-speed AT"),
                v("GTX Plus Turbo DCT", "Turbo Petrol", "7-Speed DCT", "₹19.25 Lakh", "₹24.61 Lakh", "16.50 km/l", "1.5L T-GDi Turbo Petrol", "10.25-inch screen, ventilated seats & Bose 8-speaker sound"),
                v("X-Line Diesel AT", "Diesel", "6-Speed AT", "₹20.45 Lakh", "₹27.01 Lakh", "18.00 km/l", "1.5L CRDi Diesel", "Flagship Matte Graphite 6-seater lounge MPV")
            ]
        },

        "mg-windsor-ev": {
            status: "On Sale (India)",
            seating: "5 Seater (135° Aero-Lounge)",
            colors: [
                c("Turquoise Green", "#2b6f6c"),
                c("Pearl White", "#f2f3f5"),
                c("Clay Beige", "#b8aa96"),
                c("Starburst Black", "#16181e")
            ],
            variants: [
                v("Excite", "Electric (38 kWh)", "Automatic EV", "₹14.00 Lakh", "₹17.38 Lakh", "332 km", "38 kWh LFP Battery (136 PS)", "135° reclining Aero-Lounge rear seats & 10.1-inch screen"),
                v("Exclusive", "Electric (38 kWh)", "Automatic EV", "₹15.10 Lakh", "₹18.85 Lakh", "332 km", "38 kWh LFP Battery (136 PS)", "15.6-inch GrandView touch display, 360° camera & 18-inch alloys"),
                v("Essence", "Electric (38 kWh)", "Automatic EV", "₹16.15 Lakh", "₹20.00 Lakh", "332 km", "38 kWh LFP Battery (136 PS)", "Infinity View glass roof, ventilated seats & Infinity 9-speaker audio"),
                v("Exclusive Pro", "Electric (52.9 kWh)", "Automatic EV", "₹18.10 Lakh", "₹21.02 Lakh", "449 km", "52.9 kWh Pro LFP Battery", "449 km extended range battery with V2L capability"),
                v("Essence Pro", "Electric (52.9 kWh)", "Automatic EV", "₹19.15 Lakh", "₹22.28 Lakh", "449 km", "52.9 kWh Pro LFP Battery", "Flagship 449 km EV with Level 2 ADAS & powered tailgate")
            ]
        },

        "tata-nexon-ev": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Empowered Oxide / Black Roof", "#8d7863", "#15171c"),
                c("Pristine White / Black Roof", "#f2f3f5", "#15171c"),
                c("Daytona Grey / Black Roof", "#555a62", "#15171c"),
                c("Pure Grey / Black Roof", "#7d838c", "#15171c"),
                c("Ocean Blue / Black Roof", "#216e8d", "#15171c"),
                c("Dark Edition", "#14161b")
            ],
            variants: [
                v("Creative Plus MR", "Electric (30 kWh)", "Automatic EV", "₹12.49 Lakh", "₹14.60 Lakh", "275 km", "30 kWh Medium Range Battery", "6 airbags, 10.25-inch touchscreen & electronic parking brake"),
                v("Creative 45 LR", "Electric (45 kWh)", "Automatic EV", "₹14.44 Lakh", "₹16.49 Lakh", "489 km", "45 kWh Long Range Battery", "489 km certified range with fast DC charging"),
                v("Fearless LR", "Electric (45 kWh)", "Automatic EV", "₹15.99 Lakh", "₹17.85 Lakh", "489 km", "45 kWh Long Range Battery", "12.3-inch Cinematic Harman display & 360° camera"),
                v("Empowered 45 LR", "Electric (45 kWh)", "Automatic EV", "₹16.44 Lakh", "₹18.78 Lakh", "489 km", "45 kWh Long Range Battery", "Arcade.ev apps, V2V/V2L charging & air purifier"),
                v("Empowered Plus LR", "Electric (45 kWh)", "Automatic EV", "₹17.99 Lakh", "₹20.53 Lakh", "489 km", "45 kWh Long Range Battery", "Flagship EV with panoramic sunroof, ventilated seats & JBL 9-speaker sound")
            ]
        },

        "tata-punch-ev": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Fearless Yellow / Black Roof", "#d6b026", "#15171c"),
                c("Supernova Copper / Black Roof", "#9f5539", "#15171c"),
                c("Bengal Rouge / Black Roof", "#a8242e", "#15171c"),
                c("Empowered Oxide / Black Roof", "#8d7863", "#15171c"),
                c("Pristine White / Black Roof", "#f2f3f5", "#15171c"),
                c("Pure Grey / Black Roof", "#7a8089", "#15171c")
            ],
            variants: [
                v("Smart 30", "Electric (30 kWh)", "Automatic EV", "₹9.69 Lakh", "₹10.91 Lakh", "275 km", "30 kWh acti.ev Battery", "6 airbags, LED headlamps & multi-mode regen paddles"),
                v("Smart Plus 30", "Electric (30 kWh)", "Automatic EV", "₹10.29 Lakh", "₹11.55 Lakh", "275 km", "30 kWh acti.ev Battery", "Touchscreen infotainment & illuminated steering logo"),
                v("Smart Plus 40", "Electric (40 kWh)", "Automatic EV", "₹10.89 Lakh", "₹12.25 Lakh", "421 km", "40 kWh Long Range Battery", "Long-range micro SUV with 122 PS motor"),
                v("Adventure 40", "Electric (40 kWh)", "Automatic EV", "₹11.59 Lakh", "₹13.00 Lakh", "421 km", "40 kWh Long Range Battery", "Cruise control, electronic parking brake & front fogs"),
                v("Empowered 40", "Electric (40 kWh)", "Automatic EV", "₹12.29 Lakh", "₹13.80 Lakh", "421 km", "40 kWh Long Range Battery", "Dual 10.25-inch screens, 360° camera & ventilated seats"),
                v("Empowered Plus S 40", "Electric (40 kWh)", "Automatic EV", "₹12.59 Lakh", "₹14.97 Lakh", "421 km", "40 kWh Long Range Battery", "Flagship LR with voice-assisted sunroof & 7.2 kW AC fast charger")
            ]
        },

        "tata-tiago-ev": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Pristine White", "#f2f3f5"),
                c("Daytona Grey", "#555a62"),
                c("Pure Grey", "#7a8089"),
                c("Pangong Pulse", "#2b6c88"),
                c("Dehradun Dew", "#8da69e"),
                c("Sobo Surge", "#394867")
            ],
            variants: [
                v("Smart MR", "Electric (19.2 kWh)", "Automatic EV", "₹6.99 Lakh", "₹7.99 Lakh", "226 km", "19.2 kWh IP67 Ziptron Battery", "Accessible city EV with 8-year battery warranty"),
                v("Pure Plus MR", "Electric (19.2 kWh)", "Automatic EV", "₹8.49 Lakh", "₹9.66 Lakh", "226 km", "19.2 kWh IP67 Ziptron Battery", "7-inch Harman infotainment & auto climate control"),
                v("Pure Plus LR", "Electric (24 kWh)", "Automatic EV", "₹9.49 Lakh", "₹10.75 Lakh", "285 km", "24 kWh Long Range Battery", "Long-range city & weekend EV"),
                v("Creative Plus LR", "Electric (24 kWh)", "Automatic EV", "₹9.99 Lakh", "₹11.64 Lakh", "285 km", "24 kWh Long Range Battery", "Cruise control, projector headlamps & rain-sensing wipers")
            ]
        },

        "mahindra-xev-9e": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Everest White", "#f3f4f6"),
                c("Desert Myst", "#b8a58a"),
                c("Tango Red", "#be1e28"),
                c("Deep Forest", "#1e3d32"),
                c("Nebula Blue", "#23436b"),
                c("Ruby Velvet", "#7a1d2a"),
                c("Stealth Black", "#15171c"),
                c("Satin White", "#e7e8ec")
            ],
            variants: [
                v("Pack One 59 kWh", "Electric (59 kWh)", "Automatic EV", "₹21.90 Lakh", "₹25.33 Lakh", "542 km", "59 kWh LFP Battery (231 PS)", "Coast-to-coast triple 12.3-inch screens & 6 airbags"),
                v("Pack Two 59 kWh", "Electric (59 kWh)", "Automatic EV", "₹25.65 Lakh", "₹29.10 Lakh", "542 km", "59 kWh LFP Battery (231 PS)", "Harman Kardon 16-speaker Dolby Atmos & Level 2 ADAS"),
                v("Pack Two 79 kWh", "Electric (79 kWh)", "Automatic EV", "₹27.00 Lakh", "₹31.00 Lakh", "656 km", "79 kWh LFP Battery (286 PS)", "656 km MIDC range + panoramic glass roof"),
                v("Pack Three 79 kWh", "Electric (79 kWh)", "Automatic EV", "₹30.50 Lakh", "₹35.50 Lakh", "656 km", "79 kWh LFP Battery (286 PS)", "VisionX AR Head-Up Display, 7 airbags & AutoPark"),
                v("Pack Three Cineluxe 79 kWh", "Electric (79 kWh)", "Automatic EV", "₹31.25 Lakh", "₹37.83 Lakh", "656 km", "79 kWh LFP Battery (286 PS)", "Flagship coupé EV with 11.2 kW charger & full luxury suite")
            ]
        },

        "mahindra-xev-9s": {
            status: "On Sale (India)",
            seating: "6 / 7 Seater",
            colors: [
                c("Everest White", "#f3f4f6"),
                c("Desert Myst", "#b8a58a"),
                c("Stealth Black", "#15171c"),
                c("Ruby Velvet", "#7a1d2a"),
                c("Midnight Black", "#12151c"),
                c("Nebula Blue", "#23436b")
            ],
            variants: [
                v("Pack One Above 59 kWh", "Electric (59 kWh)", "Automatic EV", "₹19.95 Lakh", "₹23.57 Lakh", "542 km", "59 kWh LFP Battery", "7-seat electric-origin architecture with triple cockpit displays"),
                v("Pack Two Above 70 kWh", "Electric (70 kWh)", "Automatic EV", "₹24.45 Lakh", "₹29.14 Lakh", "610 km", "70 kWh LFP Battery", "Panoramic skyroof, MAIA intelligent suite & Level 2 ADAS"),
                v("Pack Three 79 kWh", "Electric (79 kWh)", "Automatic EV", "₹27.35 Lakh", "₹32.39 Lakh", "679 km", "79 kWh LFP Battery", "6-seat captain chair option & Harman Kardon Dolby Atmos"),
                v("Pack Three Above 79 kWh", "Electric (79 kWh)", "Automatic EV", "₹29.45 Lakh", "₹34.82 Lakh", "679 km", "79 kWh LFP Battery", "Flagship 3-row EV with 679 km MIDC range & AutoPark")
            ]
        },

        "mahindra-be-6": {
            status: "On Sale (India)",
            seating: "5 Seater",
            colors: [
                c("Desert Myst", "#b8a58a"),
                c("Everest White", "#f3f4f6"),
                c("Firestorm Orange", "#d94e1f"),
                c("Tango Red", "#be1e28"),
                c("Deep Forest", "#1e3d32"),
                c("Stealth Black", "#15171c"),
                c("Graphite Storm", "#535862"),
                c("Rosso Impulso", "#b81c28")
            ],
            variants: [
                v("Pack One / Sporteq One 59 kWh", "Electric (59 kWh)", "Automatic EV", "₹18.90 Lakh", "₹22.20 Lakh", "556 km", "59 kWh LFP Battery (231 PS)", "Fighter-jet cockpit, dual 12.3-inch screens & 6 airbags"),
                v("Pack Two / Sporteq Two 59 kWh", "Electric (59 kWh)", "Automatic EV", "₹20.50 Lakh", "₹23.84 Lakh", "556 km", "59 kWh LFP Battery (231 PS)", "16-speaker Harman Kardon Dolby Atmos & Level 2 ADAS"),
                v("Pack Three / Sporteq Three 79 kWh", "Electric (79 kWh)", "Automatic EV", "₹23.90 Lakh", "₹27.33 Lakh", "682 km", "79 kWh LFP Battery (286 PS)", "0–100 km/h in 6.7s & 20–80% DC charge in 20 mins"),
                v("Pack Three Launch / Sporteq Four", "Electric (79 kWh)", "Automatic EV", "₹26.95 Lakh", "₹31.34 Lakh", "682 km", "79 kWh LFP Battery (286 PS)", "VisionX AR HUD, AutoPark, 7 airbags & illuminated Infinity Roof")
            ]
        },

        "mg-comet-ev": {
            status: "On Sale (India)",
            seating: "4 Seater",
            colors: [
                c("Candy White", "#f4f4f6"),
                c("Starry Black", "#16181e"),
                c("Aurora Silver", "#bfc5cd"),
                c("Candy White / Starry Black Roof", "#f4f4f6", "#16181e"),
                c("Apple Green / Starry Black Roof", "#76a83b", "#16181e")
            ],
            variants: [
                v("Executive", "Electric (17.3 kWh)", "Automatic EV", "₹7.90 Lakh", "₹8.72 Lakh", "230 km", "17.3 kWh Prismatic Battery (42 PS)", "Compact 2-door city footprint with dual airbags & ABS"),
                v("Excite", "Electric (17.3 kWh)", "Automatic EV", "₹8.99 Lakh", "₹9.94 Lakh", "230 km", "17.3 kWh Prismatic Battery (42 PS)", "Dual 10.25-inch floating screens & wireless CarPlay"),
                v("Excite FC", "Electric (17.4 kWh)", "Automatic EV", "₹9.28 Lakh", "₹10.23 Lakh", "230 km", "17.4 kWh Prismatic Battery (42 PS)", "Adds 7.4 kW AC fast charging & electronic parking brake"),
                v("Exclusive", "Electric (17.3 kWh)", "Automatic EV", "₹9.85 Lakh", "₹10.92 Lakh", "230 km", "17.3 kWh Prismatic Battery (42 PS)", "i-Smart connected car tech, 55+ commands & leatherette seats"),
                v("Exclusive FC", "Electric (17.4 kWh)", "Automatic EV", "₹10.17 Lakh", "₹11.62 Lakh", "230 km", "17.4 kWh Prismatic Battery (42 PS)", "Flagship fast-charging urban EV with 4-wheel disc brakes")
            ]
        }
    };

    global.CAR_DETAILS_BY_SLUG = CAR_DETAILS_BY_SLUG;
})(typeof window !== "undefined" ? window : globalThis);
