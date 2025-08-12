// Application Data
const appData = {
    lessons: [
        {
            id: 1,
            title: "Figma bilan tanishish",
            description: "Figma dasturining asoslari va interfeysi bilan tanishish. Asosiy vositalar va ularning vazifalarini o'rganish.",
            difficulty: "beginner",
            icon: "fas fa-play-circle"
        },
        {
            id: 2,
            title: "Shakl va ob'ektlar yaratish",
            description: "Turli shakl vositalaridan foydalanib, asosiy ob'ektlar va shakllar yaratishni o'rganish.",
            difficulty: "beginner",
            icon: "fas fa-shapes"
        },
        {
            id: 3,
            title: "Matn bilan ishlash",
            description: "Figmada matn qo'shish, formatlash va stillashtirish usullarini o'rganish.",
            difficulty: "beginner",
            icon: "fas fa-font"
        },
        {
            id: 4,
            title: "Ranglar va gradientlar",
            description: "Ranglar palitasi, gradientlar va ranglar bilan professional ishlash usullari.",
            difficulty: "beginner",
            icon: "fas fa-palette"
        },
        {
            id: 5,
            title: "Qatlamlar va guruhlash",
            description: "Qatlamlar paneli, ob'ektlarni tartibga solish va guruhlash usullari.",
            difficulty: "beginner",
            icon: "fas fa-layer-group"
        },
        {
            id: 6,
            title: "Alignment va spacing",
            description: "Ob'ektlarni to'g'ri joylashtirish va ular orasidagi masofalarni sozlash.",
            difficulty: "intermediate",
            icon: "fas fa-align-center"
        },
        {
            id: 7,
            title: "Komponentlar yaratish",
            description: "Qayta ishlatilish mumkin bo'lgan komponentlar yaratish va ulardan foydalanish.",
            difficulty: "intermediate",
            icon: "fas fa-puzzle-piece"
        },
        {
            id: 8,
            title: "Auto Layout",
            description: "Auto Layout xususiyati bilan responsiv dizaynlar yaratish usullari.",
            difficulty: "intermediate",
            icon: "fas fa-magic"
        },
        {
            id: 9,
            title: "Constraints va responsiv dizayn",
            description: "Turli ekran o'lchamlari uchun moslashuvchi dizaynlar yaratish.",
            difficulty: "intermediate",
            icon: "fas fa-mobile-alt"
        },
        {
            id: 10,
            title: "Prototyping asoslari",
            description: "Interaktiv prototiplar yaratish va animatsiyalar qo'shish.",
            difficulty: "intermediate",
            icon: "fas fa-link"
        },
        {
            id: 11,
            title: "Effektlar va soyalar",
            description: "Drop shadow, blur va boshqa visual effektlardan foydalanish.",
            difficulty: "intermediate",
            icon: "fas fa-star"
        },
        {
            id: 12,
            title: "Maskalar va clipping",
            description: "Maskalásh texnikasi va ob'ektlarni kesish usullari.",
            difficulty: "intermediate",
            icon: "fas fa-cut"
        },
        {
            id: 13,
            title: "Design System yaratish",
            description: "Katta loyihalar uchun design system va style guide yaratish.",
            difficulty: "advanced",
            icon: "fas fa-cogs"
        },
        {
            id: 14,
            title: "Variants va states",
            description: "Komponent variantlari va turli holatlarni boshqarish.",
            difficulty: "advanced",
            icon: "fas fa-exchange-alt"
        },
        {
            id: 15,
            title: "Boolean operations",
            description: "Shakllarni birlashtirish, ayirish va kesishish operatsiyalari.",
            difficulty: "advanced",
            icon: "fas fa-object-group"
        },
        {
            id: 16,
            title: "Plugins bilan ishlash",
            description: "Figma plaginlaridan foydalanish va ish samaradorligini oshirish.",
            difficulty: "intermediate",
            icon: "fas fa-plug"
        },
        {
            id: 17,
            title: "Collaborative dizayn",
            description: "Jamoa bilan ishlash, sharh qoldirish va real vaqt hamkorligi.",
            difficulty: "intermediate",
            icon: "fas fa-users"
        },
        {
            id: 18,
            title: "Version control",
            description: "Dizayn versiyalarini boshqarish va tarix bilan ishlash.",
            difficulty: "intermediate",
            icon: "fas fa-code-branch"
        },
        {
            id: 19,
            title: "Export va assets",
            description: "Turli formatlarда export qilish va asset generatsiya qilish.",
            difficulty: "intermediate",
            icon: "fas fa-download"
        },
        {
            id: 20,
            title: "Style guide yaratish",
            description: "Professional style guide va dokumentatsiya yaratish usullari.",
            difficulty: "advanced",
            icon: "fas fa-book"
        },
        {
            id: 21,
            title: "Icon design",
            description: "Professional icon va piktoqrammalar yaratish texnikasi.",
            difficulty: "intermediate",
            icon: "fas fa-icons"
        },
        {
            id: 22,
            title: "Logo dizayni",
            description: "Figmada brand identity va logo yaratish usullari.",
            difficulty: "advanced",
            icon: "fas fa-certificate"
        },
        {
            id: 23,
            title: "Web design patterns",
            description: "Zamonaviy web dizayn patternlari va UI elementlari.",
            difficulty: "advanced",
            icon: "fas fa-globe"
        },
        {
            id: 24,
            title: "Mobile app design",
            description: "iOS va Android uchun mobil ilova dizayni yaratish.",
            difficulty: "advanced",
            icon: "fas fa-mobile"
        },
        {
            id: 25,
            title: "Animation va micro-interactions",
            description: "Figmada animatsiya va mikro-interaksiyalar yaratish.",
            difficulty: "advanced",
            icon: "fas fa-play"
        },
        {
            id: 26,
            title: "Design handoff",
            description: "Dizaynni dasturchilarga topshirish va dev mode.",
            difficulty: "intermediate",
            icon: "fas fa-hand-holding"
        },
        {
            id: 27,
            title: "User testing va feedback",
            description: "Figma prototiplarida foydalanuvchi testlari o'tkazish.",
            difficulty: "intermediate",
            icon: "fas fa-user-check"
        },
        {
            id: 28,
            title: "Design tokens",
            description: "Design tokenlar yaratish va boshqarish usullari.",
            difficulty: "advanced",
            icon: "fas fa-coins"
        },
        {
            id: 29,
            title: "API integration",
            description: "Figma API dan foydalanish va integratsiya qilish.",
            difficulty: "advanced",
            icon: "fas fa-code"
        },
        {
            id: 30,
            title: "Professional workflow",
            description: "Professional dizayner sifatida samarali ish olib borish usullari.",
            difficulty: "advanced",
            icon: "fas fa-briefcase"
        },
        {
            id: 31,
            title: "Figma Community",
            description: "Figma Community'dan foydalanish va resource'lar topish.",
            difficulty: "beginner",
            icon: "fas fa-community"
        },
        {
            id: 32,
            title: "Performance optimization",
            description: "Katta fayllar bilan ishlash va performance optimizatsiya.",
            difficulty: "advanced",
            icon: "fas fa-tachometer-alt"
        }
    ],

    practices: [
        {
            id: 1,
            title: "Oddiy tugma yaratish",
            description: "CSS button kabi ko'rinishda oddiy tugma dizayni yarating",
            icon: "fas fa-hand-pointer",
            solution: "Primary tugma: 120x40px, border-radius: 8px, background: #007AFF, text: 16px/medium"
        },
        {
            id: 2,
            title: "Navigation bar",
            description: "Web sayt uchun responsive navigation bar yarating",
            icon: "fas fa-bars",
            solution: "Header: 1200x80px, logo + 5 ta menyu elementi, mobile hamburger menu"
        },
        {
            id: 3,
            title: "Card component",
            description: "Product card komponenti yarating",
            icon: "fas fa-id-card",
            solution: "Card: 300x400px, rasm (300x200px), title, description, price, button"
        },
        {
            id: 4,
            title: "Login forma",
            description: "Email va parol bilan login forma dizayni",
            icon: "fas fa-sign-in-alt",
            solution: "Form: 400x300px, 2ta input field, 1ta button, forgot password link"
        },
        {
            id: 5,
            title: "Hero section",
            description: "Landing page uchun hero section yarating",
            icon: "fas fa-star",
            solution: "Section: 1200x600px, title (48px), subtitle, 2ta CTA button, hero image"
        },
        {
            id: 6,
            title: "Icon set",
            description: "8ta monoton icon yarating",
            icon: "fas fa-icons",
            solution: "Har bir icon: 24x24px grid, 2px stroke, rounded corners, monoton rang"
        },
        {
            id: 7,
            title: "Pricing table",
            description: "3 xil tarif rejasi bilan pricing table",
            icon: "fas fa-dollar-sign",
            solution: "3ta column, header, price, features list, CTA button, popular badge"
        },
        {
            id: 8,
            title: "Dashboard widget",
            description: "Analytics dashboard uchun statistic widget",
            icon: "fas fa-chart-line",
            solution: "Widget: 300x200px, title, number, percentage, mini chart, color coding"
        },
        {
            id: 9,
            title: "Mobile app tab bar",
            description: "iOS yoki Android uchun bottom tab bar",
            icon: "fas fa-mobile-alt",
            solution: "Tab bar: 375x80px, 5ta tab, icon + label, active/inactive states"
        },
        {
            id: 10,
            title: "Search input",
            description: "Autocomplete suggestli search input",
            icon: "fas fa-search",
            solution: "Input: 400x40px, search icon, placeholder, dropdown suggestions, hover states"
        },
        {
            id: 11,
            title: "Newsletter signup",
            description: "Email ro'yxatga olish uchun signup form",
            icon: "fas fa-envelope",
            solution: "Section: 600x200px, title, description, email input, subscribe button"
        },
        {
            id: 12,
            title: "Toggle switch",
            description: "On/off toggle switch komponenti",
            icon: "fas fa-toggle-on",
            solution: "Toggle: 50x28px, rounded, smooth transition, on/off states, disabled state"
        },
        {
            id: 13,
            title: "Progress bar",
            description: "Yuklash jarayonini ko'rsatuvchi progress bar",
            icon: "fas fa-tasks",
            solution: "Progress: 300x8px, background, fill, percentage label, smooth animation"
        },
        {
            id: 14,
            title: "Alert/notification",
            description: "Success, error va warning notification",
            icon: "fas fa-bell",
            solution: "Alert: 400x60px, icon, message, close button, 3 xil variant (success/error/warning)"
        },
        {
            id: 15,
            title: "Avatar component",
            description: "User avatar komponentlari to'plami",
            icon: "fas fa-user-circle",
            solution: "Avatar: 40x40px, image placeholder, initials fallback, online indicator"
        },
        {
            id: 16,
            title: "Dropdown menu",
            description: "Navigation uchun dropdown menu",
            icon: "fas fa-chevron-down",
            solution: "Menu: trigger button + dropdown list, hover/active states, dividers"
        },
        {
            id: 17,
            title: "Breadcrumb navigation",
            description: "Web sayt uchun breadcrumb navigatsiya",
            icon: "fas fa-route",
            solution: "Breadcrumb: Home > Category > Product, separators, active/inactive states"
        },
        {
            id: 18,
            title: "Modal dialog",
            description: "Form yoki content uchun modal oyna",
            icon: "fas fa-window-restore",
            solution: "Modal: overlay + dialog box, title, content area, action buttons, close button"
        },
        {
            id: 19,
            title: "Loading spinner",
            description: "Turli xil loading animatsiya indikatorlari",
            icon: "fas fa-spinner",
            solution: "Spinner: 3 xil variant (dots, circle, bars), animation frames"
        },
        {
            id: 20,
            title: "Rating component",
            description: "5 yulduzli rating sistema",
            icon: "fas fa-star",
            solution: "Rating: 5ta star icon, filled/empty states, half-star support, sizes"
        },
        {
            id: 21,
            title: "Tag/badge system",
            description: "Kategoriya va holatlar uchun tag'lar",
            icon: "fas fa-tag",
            solution: "Tags: rounded, different colors, sizes (small/medium/large), removable"
        },
        {
            id: 22,
            title: "Stepper component",
            description: "Multi-step forma uchun stepper",
            icon: "fas fa-list-ol",
            solution: "Stepper: 4ta step, completed/active/upcoming states, connecting lines"
        },
        {
            id: 23,
            title: "Data table",
            description: "Admin panel uchun data table",
            icon: "fas fa-table",
            solution: "Table: header, sortable columns, action buttons, pagination, stripe rows"
        },
        {
            id: 24,
            title: "Image gallery",
            description: "Product rasmlar gallereyasi",
            icon: "fas fa-images",
            solution: "Gallery: main image + thumbnails, navigation arrows, zoom functionality"
        },
        {
            id: 25,
            title: "Accordion component",
            description: "FAQ yoki content uchun accordion",
            icon: "fas fa-list",
            solution: "Accordion: expandable sections, chevron icons, smooth transitions"
        },
        {
            id: 26,
            title: "Calendar widget",
            description: "Date picker uchun calendar",
            icon: "fas fa-calendar",
            solution: "Calendar: month view, date selection, navigation, today highlight"
        },
        {
            id: 27,
            title: "Chat message bubble",
            description: "Messaging app uchun chat bubble",
            icon: "fas fa-comment",
            solution: "Bubble: sent/received variants, timestamp, read indicators, emoji support"
        },
        {
            id: 28,
            title: "Slider/carousel",
            description: "Content showcase uchun slider",
            icon: "fas fa-sliders-h",
            solution: "Slider: slides, navigation dots, arrow controls, auto-play indicator"
        },
        {
            id: 29,
            title: "Empty state",
            description: "Ma'lumot yo'q holati uchun empty state",
            icon: "fas fa-inbox",
            solution: "Empty state: illustration, title, description, action button, friendly tone"
        },
        {
            id: 30,
            title: "Sidebar navigation",
            description: "Dashboard uchun sidebar menu",
            icon: "fas fa-bars",
            solution: "Sidebar: logo, menu items, icons, active states, collapsible"
        },
        {
            id: 31,
            title: "Profile card",
            description: "User profile ma'lumotlari kartasi",
            icon: "fas fa-id-badge",
            solution: "Profile: avatar, name, role, contact info, social links, actions"
        },
        {
            id: 32,
            title: "Search results",
            description: "Search natijalar sahifasi",
            icon: "fas fa-search",
            solution: "Results: search bar, filters, result items, pagination, sort options"
        },
        {
            id: 33,
            title: "Status indicator",
            description: "Server yoki service holati indikatori",
            icon: "fas fa-circle",
            solution: "Status: online/offline/maintenance, color coding, labels, animation"
        },
        {
            id: 34,
            title: "Tooltip component",
            description: "Ma'lumot ko'rsatish uchun tooltip",
            icon: "fas fa-question-circle",
            solution: "Tooltip: trigger element, popup content, arrow pointer, positioning"
        },
        {
            id: 35,
            title: "Video player",
            description: "Custom video player interface",
            icon: "fas fa-play",
            solution: "Player: video area, controls, progress bar, volume, fullscreen, quality"
        },
        {
            id: 36,
            title: "File upload",
            description: "Drag & drop file upload area",
            icon: "fas fa-upload",
            solution: "Upload: drop zone, file list, progress bars, supported formats, preview"
        },
        {
            id: 37,
            title: "E-commerce product",
            description: "Product detail sahifasi layout",
            icon: "fas fa-shopping-cart",
            solution: "Product: image gallery, title, price, description, variants, add to cart"
        },
        {
            id: 38,
            title: "Blog post card",
            description: "Blog maqola kartasi",
            icon: "fas fa-newspaper",
            solution: "Post: featured image, title, excerpt, author, date, read time, tags"
        },
        {
            id: 39,
            title: "Weather widget",
            description: "Ob-havo ma'lumotlari widget",
            icon: "fas fa-sun",
            solution: "Weather: location, temperature, condition icon, forecast, additional info"
        },
        {
            id: 40,
            title: "Checkbox group",
            description: "Multiple selection uchun checkbox",
            icon: "fas fa-check-square",
            solution: "Checkboxes: group label, individual items, select all, indeterminate state"
        },
        {
            id: 41,
            title: "Radio button group",
            description: "Single selection uchun radio button",
            icon: "fas fa-dot-circle",
            solution: "Radio: group label, options, selected state, disabled options"
        },
        {
            id: 42,
            title: "Color picker",
            description: "Rang tanlash uchun color picker",
            icon: "fas fa-palette",
            solution: "Picker: color wheel, RGB/HEX inputs, swatches, recent colors"
        },
        {
            id: 43,
            title: "Timeline component",
            description: "Hodisalar uchun timeline",
            icon: "fas fa-stream",
            solution: "Timeline: events, dates, connecting line, icons, descriptions"
        },
        {
            id: 44,
            title: "Shopping cart",
            description: "E-commerce uchun shopping cart",
            icon: "fas fa-shopping-basket",
            solution: "Cart: items list, quantities, prices, total, checkout button, remove items"
        },
        {
            id: 45,
            title: "Error page 404",
            description: "404 sahifa topilmadi sahifasi",
            icon: "fas fa-exclamation-triangle",
            solution: "404: illustration, title, description, search bar, navigation links"
        },
        {
            id: 46,
            title: "Pricing comparison",
            description: "Tarif rejalarini solishtiritsh jadvali",
            icon: "fas fa-balance-scale",
            solution: "Comparison: features list, plans, checkmarks, highlighted plan, pricing"
        },
        {
            id: 47,
            title: "Team member card",
            description: "Jamoa a'zolari kartasi",
            icon: "fas fa-users",
            solution: "Member: photo, name, position, bio, social links, contact info"
        },
        {
            id: 48,
            title: "Feedback form",
            description: "Foydalanuvchi fikr-mulohaza formasi",
            icon: "fas fa-comment-dots",
            solution: "Form: rating, categories, text area, contact info, submit button"
        },
        {
            id: 49,
            title: "Onboarding screen",
            description: "App tanishtiruv sahifalari",
            icon: "fas fa-handshake",
            solution: "Onboarding: illustration, title, description, skip/next buttons, indicators"
        },
        {
            id: 50,
            title: "Dashboard overview",
            description: "Admin dashboard bosh sahifa",
            icon: "fas fa-tachometer-alt",
            solution: "Dashboard: header, sidebar, widgets grid, charts, statistics, notifications"
        },
        {
            id: 51,
            title: "Music player",
            description: "Audio pleyir interfeysi",
            icon: "fas fa-music",
            solution: "Player: album art, track info, controls, progress bar, volume, playlist"
        },
        {
            id: 52,
            title: "Social media post",
            description: "Ijtimoiy tarmoq posti kartasi",
            icon: "fas fa-share-alt",
            solution: "Post: user info, content, images, actions (like, comment, share), timestamp"
        }
    ],

    dailyChallenges: [
        {
            id: 1,
            title: "Minimalist tugma yaratish",
            description: "Clean va zamonaviy ko'rinishda minimalist stil tugma yarating. Faqat 2 ta rang ishlatishingiz mumkin.",
            difficulty: "beginner",
            timeEstimate: "15 daqiqa",
            icon: "fas fa-hand-pointer"
        },
        {
            id: 2,
            title: "Mobil ikonka to'plami",
            description: "Mobil ilova uchun 6 ta bir xil stildagi monoton ikonka yarating. Tab bar uchun mos bo'lishi kerak.",
            difficulty: "intermediate",
            timeEstimate: "30 daqiqa",
            icon: "fas fa-mobile-alt"
        },
        {
            id: 3,
            title: "Gradient card dizayni",
            description: "Chiroyli gradient orqa fon bilan product card yarating. Shadow va hover effektlarini qo'shing.",
            difficulty: "intermediate",
            timeEstimate: "25 daqiqa",
            icon: "fas fa-id-card"
        },
        {
            id: 4,
            title: "Logo redesign",
            description: "Mavjud logoni qayta loyihalang. Zamonaviy va minimalist uslubda bajarilishi kerak.",
            difficulty: "advanced",
            timeEstimate: "45 daqiqa",
            icon: "fas fa-certificate"
        },
        {
            id: 5,
            title: "Dashbord widget",
            description: "Analytics ma'lumotlari uchun interaktiv widget yarating. Chart va statistika ko'rsating.",
            difficulty: "advanced",
            timeEstimate: "40 daqiqa",
            icon: "fas fa-chart-bar"
        },
        {
            id: 6,
            title: "Landing page hero",
            description: "Startup uchun hero section yarating. CTAs, headline va hero image bo'lishi kerak.",
            difficulty: "intermediate",
            timeEstimate: "35 daqiqa",
            icon: "fas fa-rocket"
        },
        {
            id: 7,
            title: "E-commerce checkout",
            description: "3 bosqichli checkout jarayoni uchun stepper va formalar yarating.",
            difficulty: "advanced",
            timeEstimate: "50 daqiqa",
            icon: "fas fa-shopping-cart"
        },
        {
            id: 8,
            title: "Social media post",
            description: "Instagram uchun carousel post template yarating. Brand guidelines asosida.",
            difficulty: "beginner",
            timeEstimate: "20 daqiqa",
            icon: "fas fa-camera"
        },
        {
            id: 9,
            title: "Music player UI",
            description: "Mobil music player interface yarating. Play controls va progress bar bilan.",
            difficulty: "intermediate",
            timeEstimate: "30 daqiqa",
            icon: "fas fa-music"
        },
        {
            id: 10,
            title: "404 sahifa dizayni",
            description: "Qiziqarli va user-friendly 404 error sahifa yarating. Animatsiya qo'shing.",
            difficulty: "beginner",
            timeEstimate: "25 daqiqa",
            icon: "fas fa-exclamation-triangle"
        }
    ],

    shortcuts: [
        { function: "Tanlash vositasi", windows: "V", mac: "V" },
        { function: "To'g'ri burchakli shakl", windows: "R", mac: "R" },
        { function: "Ellipse/doira", windows: "O", mac: "O" },
        { function: "Chiziq vositasi", windows: "L", mac: "L" },
        { function: "Qalam vositasi", windows: "P", mac: "P" },
        { function: "Matn vositasi", windows: "T", mac: "T" },
        { function: "Frame yaratish", windows: "F", mac: "F" },
        { function: "Slice yaratish", windows: "S", mac: "S" },
        { function: "Nusxa olish", windows: "Ctrl + C", mac: "Cmd + C" },
        { function: "Joylashtirish", windows: "Ctrl + V", mac: "Cmd + V" },
        { function: "O'rнига joylashtirish", windows: "Ctrl + Shift + V", mac: "Cmd + Shift + V" },
        { function: "Bekor qilish", windows: "Ctrl + Z", mac: "Cmd + Z" },
        { function: "Qaytarish", windows: "Ctrl + Shift + Z", mac: "Cmd + Shift + Z" },
        { function: "Saqlash", windows: "Ctrl + S", mac: "Cmd + S" },
        { function: "Export qilish", windows: "Ctrl + Shift + E", mac: "Cmd + Shift + E" },
        { function: "Guruhlash", windows: "Ctrl + G", mac: "Cmd + G" },
        { function: "Guruhdan chiqarish", windows: "Ctrl + Shift + G", mac: "Cmd + Shift + G" },
        { function: "Oldinga o'tkazish", windows: "Ctrl + ]", mac: "Cmd + ]" },
        { function: "Orqaga o'tkazish", windows: "Ctrl + [", mac: "Cmd + [" },
        { function: "Eng oldinga", windows: "Ctrl + Shift + ]", mac: "Cmd + Shift + ]" },
        { function: "Eng orqaga", windows: "Ctrl + Shift + [", mac: "Cmd + Shift + [" },
        { function: "Markazlashtirish (gorizotal)", windows: "Alt + H", mac: "Option + H" },
        { function: "Markazlashtirish (vertikal)", windows: "Alt + V", mac: "Option + V" },
        { function: "Taqsimlash (gorizotal)", windows: "Alt + Shift + H", mac: "Option + Shift + H" },
        { function: "Taqsimlash (vertikal)", windows: "Alt + Shift + V", mac: "Option + Shift + V" },
        { function: "Zoom 100%", windows: "Ctrl + 0", mac: "Cmd + 0" },
        { function: "Ekranga sig'dirish", windows: "Ctrl + 1", mac: "Cmd + 1" },
        { function: "Tanlanganini ko'rsatish", windows: "Ctrl + 2", mac: "Cmd + 2" },
        { function: "Zoom in", windows: "Ctrl + Plus", mac: "Cmd + Plus" },
        { function: "Zoom out", windows: "Ctrl + Minus", mac: "Cmd + Minus" },
        { function: "Qatlamlar paneli", windows: "Alt + 1", mac: "Option + 1" },
        { function: "Komponentlar paneli", windows: "Alt + 2", mac: "Option + 2" },
        { function: "Design paneli", windows: "Alt + 8", mac: "Option + 8" },
        { function: "Prototype paneli", windows: "Alt + 9", mac: "Option + 9" },
        { function: "Barchani tanlash", windows: "Ctrl + A", mac: "Cmd + A" },
        { function: "Tanlovni bekor qilish", windows: "Esc", mac: "Esc" },
        { function: "Dublikatlashtirish", windows: "Ctrl + D", mac: "Cmd + D" },
        { function: "Qidirish", windows: "Ctrl + F", mac: "Cmd + F" },
        { function: "Almashtirisgh", windows: "Ctrl + R", mac: "Cmd + R" },
        { function: "Yangi sahifa", windows: "Ctrl + Shift + N", mac: "Cmd + Shift + N" },
        { function: "Sahifalarni ko'rish", windows: "Page Up/Down", mac: "Page Up/Down" },
        { function: "Hand tool", windows: "Space", mac: "Space" },
        { function: "Pipette (eyedropper)", windows: "I", mac: "I" },
        { function: "Mask bilan qirqish", windows: "Ctrl + Alt + M", mac: "Cmd + Option + M" },
        { function: "Boolean union", windows: "Ctrl + Alt + U", mac: "Cmd + Option + U" },
        { function: "Boolean subtract", windows: "Ctrl + Alt + S", mac: "Cmd + Option + S" },
        { function: "Boolean intersect", windows: "Ctrl + Alt + I", mac: "Cmd + Option + I" },
        { function: "Boolean exclude", windows: "Ctrl + Alt + X", mac: "Cmd + Option + X" },
        { function: "Path ni tekislash", windows: "Ctrl + J", mac: "Cmd + J" },
        { function: "Outline stroke", windows: "Ctrl + Shift + O", mac: "Cmd + Shift + O" },
        { function: "Grid ko'rsatish", windows: "Ctrl + '", mac: "Cmd + '" },
        { function: "Layout grid", windows: "Ctrl + Shift + 4", mac: "Cmd + Shift + 4" },
        { function: "Rulers ko'rsatish", windows: "Ctrl + Shift + R", mac: "Cmd + Shift + R" }
    ],

    quizQuestions: [
        {
            id: 1,
            question: "Figma qanday turdagi dastur hisoblanadi?",
            options: [
                "Desktop aplikatsiya",
                "Mobil aplikatsiya",
                "Brauzer-ga asoslangan dizayn vositasi",
                "Video editor"
            ],
            correct: 2
        },
        {
            id: 2,
            question: "Figmada yangi frame yaratish uchun qaysi tugma ishlatiladi?",
            options: ["R", "F", "T", "O"],
            correct: 1
        },
        {
            id: 3,
            question: "Figmada komponent yaratishning maqsadi nima?",
            options: [
                "Faylni kichiklashtirish",
                "Qayta ishlatilish mumkin bo'lgan elementlar yaratish",
                "Ranglrni o'zgartirish",
                "Export qilish"
            ],
            correct: 1
        },
        {
            id: 4,
            question: "Auto Layout qachon ishlatiladi?",
            options: [
                "Ranglarni o'zgartirishda",
                "Responsiv dizayn yaratishda",
                "Matn yozishda",
                "Rasmlarni tahrirlashda"
            ],
            correct: 1
        },
        {
            id: 5,
            question: "Figmada qatlamlarni tartibga solish uchun qaysi klaviatura birikmalari ishlatiladi?",
            options: [
                "Ctrl + G / Cmd + G",
                "Ctrl + ] / Cmd + ]",
                "Ctrl + C / Cmd + C",
                "Ctrl + Z / Cmd + Z"
            ],
            correct: 1
        },
        {
            id: 6,
            question: "Boolean operatsiyalar nima uchun ishlatiladi?",
            options: [
                "Matn formatlash",
                "Shakllarni birlashtirish va kesish",
                "Ranglarni o'zgartirish",
                "Animatsiya yaratish"
            ],
            correct: 1
        },
        {
            id: 7,
            question: "Prototyping rejimida nima amalga oshiriladi?",
            options: [
                "Ranglar tahrirlash",
                "Interaktiv havolalar yaratish",
                "Matn kiritish",
                "Export qilish"
            ],
            correct: 1
        },
        {
            id: 8,
            question: "Figmada Style system nima?",
            options: [
                "Export formati",
                "Design elementlarining birlashtirilgan to'plami",
                "Animatsiya turi",
                "File formati"
            ],
            correct: 1
        },
        {
            id: 9,
            question: "Constraints nima uchun ishlatiladi?",
            options: [
                "Animatsiya uchun",
                "Responsiv xususiyat uchun",
                "Export uchun",
                "Ranglar uchun"
            ],
            correct: 1
        },
        {
            id: 10,
            question: "Figmada vector shakllar qanday yaratiladi?",
            options: [
                "Text tool bilan",
                "Pen tool bilan",
                "Rectangle tool bilan",
                "Frame tool bilan"
            ],
            correct: 1
        },
        {
            id: 11,
            question: "Figmada instance nima?",
            options: [
                "Komponentning nusxasi",
                "Matn turi",
                "Rang ko'rsatkichi",
                "Export format"
            ],
            correct: 0
        },
        {
            id: 12,
            question: "Mask qanday ishlaydi?",
            options: [
                "Ranglarni o'zgartiradi",
                "Ob'ektni berkitadi yoki ochadi",
                "Matn qo'shadi",
                "Frame yaratadi"
            ],
            correct: 1
        },
        {
            id: 13,
            question: "Figmada collaborative ishlash imkoniyati bormi?",
            options: [
                "Yo'q",
                "Ha, real vaqt rejimida",
                "Faqat premium versiyada",
                "Faqat export qilingandan keyin"
            ],
            correct: 1
        },
        {
            id: 14,
            question: "Design System Figmada qanday tashkil etiladi?",
            options: [
                "Faqat ranglar bilan",
                "Komponentlar, styllar va assetlar bilan",
                "Faqat matnlar bilan",
                "Faqat rasmlar bilan"
            ],
            correct: 1
        },
        {
            id: 15,
            question: "Figmada version control qanday ishlaydi?",
            options: [
                "Faylni har safar yuklab olish kerak",
                "Avtomatik ravishda versiyalar saqlanadi",
                "Faqat manual saqlash",
                "Version control yo'q"
            ],
            correct: 1
        },
        {
            id: 16,
            question: "Export qilishda qanday formatlar qo'llab-quvvatlanadi?",
            options: [
                "Faqat PNG",
                "PNG, JPG, SVG, PDF",
                "Faqat SVG",
                "Faqat PDF"
            ],
            correct: 1
        },
        {
            id: 17,
            question: "Figma plugins nima uchun ishlatiladi?",
            options: [
                "Faylni kichiklashtirish",
                "Qo'shimcha funksiyalar qo'shish",
                "Export qilish",
                "Ranglarni tanlash"
            ],
            correct: 1
        },
        {
            id: 18,
            question: "Grid system Figmada qanday sozlanadi?",
            options: [
                "Faqat manual",
                "Layout grid xususiyati bilan",
                "Export vaqtida",
                "Sozlab bo'lmaydi"
            ],
            correct: 1
        },
        {
            id: 19,
            question: "Figmada qaysi rang modeli ishlatiladi?",
            options: [
                "Faqat RGB",
                "RGB, HSB, HEX",
                "Faqat CMYK",
                "Faqat HEX"
            ],
            correct: 1
        },
        {
            id: 20,
            question: "Typography systemini yaratishda nima muhim?",
            options: [
                "Faqat rang",
                "Font family, size, line height, spacing",
                "Faqat font size",
                "Faqat font family"
            ],
            correct: 1
        },
        {
            id: 21,
            question: "Figmada smart animate qanday ishlaydi?",
            options: [
                "Faqat o'lchamni o'zgartiradi",
                "Elementlar orasida smooth o'tishlar yaratadi",
                "Faqat rangni o'zgartiradi",
                "Faqat pozitsiyani o'zgartiradi"
            ],
            correct: 1
        },
        {
            id: 22,
            question: "Component variants nima uchun ishlatiladi?",
            options: [
                "Export uchun",
                "Bitta komponentning turli holatlarini yaratish",
                "Ranglarni o'zgartirish",
                "Faylni saqlash"
            ],
            correct: 1
        },
        {
            id: 23,
            question: "Figmada accessibility (foydalanish qulay)ligi qanday ta'minlanadi?",
            options: [
                "Faqat ranglar bilan",
                "Contrast, naming, structure orqali",
                "Faqat font size bilan",
                "Figmada bunday imkoniyat yo'q"
            ],
            correct: 1
        },
        {
            id: 24,
            question: "Team library nima?",
            options: [
                "File formati",
                "Jamoa uchun umumiy komponentlar va styllar",
                "Export turi",
                "Animatsiya library"
            ],
            correct: 1
        },
        {
            id: 25,
            question: "Figmada performance optimization qanday amalga oshiriladi?",
            options: [
                "Faqat fayl o'lchamini kamaytirish",
                "Unnecessary layers, effects va instance optimization",
                "Faqat ranglarni o'zgartirish",
                "Faqat export qilish"
            ],
            correct: 1
        },
        {
            id: 26,
            question: "Overlay effekti qachon ishlatiladi?",
            options: [
                "Matn ustiga rang qo'yish",
                "Prototype da modal window yaratish",
                "Export qilish",
                "Komponent yaratish"
            ],
            correct: 1
        },
        {
            id: 27,
            question: "Figmada spacing system qanday tuziladi?",
            options: [
                "Tasodifiy raqamlar",
                "4pt yoki 8pt grid asosida",
                "Faqat 10px",
                "Spacing system yo'q"
            ],
            correct: 1
        },
        {
            id: 28,
            question: "Design handoff jarayoni nima?",
            options: [
                "Faylni o'chirish",
                "Dizaynni development jamoasiga topshirish",
                "Export qilish",
                "Yangi version yaratish"
            ],
            correct: 1
        },
        {
            id: 29,
            question: "Figma API dan qanday foydalanish mumkin?",
            options: [
                "Faqat export uchun",
                "Ma'lumotlarni olish va automation uchun",
                "Faqat upload uchun",
                "API mavjud emas"
            ],
            correct: 1
        },
        {
            id: 30,
            question: "FigJam nima?",
            options: [
                "Figma file formati",
                "Brainstorming va collaboration tool",
                "Export plugin",
                "Design component"
            ],
            correct: 1
        },
        {
            id: 31,
            question: "Figmada breakpoint'lar qanday ishlatiladi?",
            options: [
                "Faqat desktop uchun",
                "Responsive design uchun turli ekran o'lchamlari",
                "Faqat mobile uchun",
                "Faqat tablet uchun"
            ],
            correct: 1
        },
        {
            id: 32,
            question: "Design token'lar nima?",
            options: [
                "Parol",
                "Design elementlarining abstraktlashtirilgan qiymatlari",
                "File nomi",
                "Export formati"
            ],
            correct: 1
        },
        {
            id: 33,
            question: "Figmada image formatting qanday amalga oshiriladi?",
            options: [
                "Faqat crop qilish",
                "Fill modes, effects va filters",
                "Faqat resize qilish",
                "Image formatting yo'q"
            ],
            correct: 1
        },
        {
            id: 34,
            question: "Component state'lari qanday yaratiladi?",
            options: [
                "Faqat rangni o'zgartirish",
                "Variants va properties orqali",
                "Faqat o'lchamni o'zgartirish",
                "State yaratib bo'lmaydi"
            ],
            correct: 1
        },
        {
            id: 35,
            question: "Figmada nested component'lar nima?",
            options: [
                "Bir-biriga bog'liq bo'lmagan komponentlar",
                "Komponent ichida boshqa komponentlar",
                "Export qilingan komponentlar",
                "O'chirilgan komponentlar"
            ],
            correct: 1
        },
        {
            id: 36,
            question: "User flow diagrammasi qanday yaratiladi?",
            options: [
                "Faqat text bilan",
                "Frames va connector arrows bilan",
                "Faqat images bilan",
                "User flow yaratib bo'lmaydi"
            ],
            correct: 1
        },
        {
            id: 37,
            question: "Figmada real data bilan ishlash mumkinmi?",
            options: [
                "Yo'q",
                "Ha, plugin'lar orqali",
                "Faqat manual",
                "Faqat premium da"
            ],
            correct: 1
        },
        {
            id: 38,
            question: "Component property types qanday turlar mavjud?",
            options: [
                "Faqat text",
                "Boolean, text, variant, instance swap",
                "Faqat boolean",
                "Faqat number"
            ],
            correct: 1
        },
        {
            id: 39,
            question: "Figmada micro-interaction'lar qanday yaratiladi?",
            options: [
                "Faqat CSS bilan",
                "Smart animate va transition settings bilan",
                "Faqat JavaScript bilan",
                "Micro-interaction yaratib bo'lmaydi"
            ],
            correct: 1
        },
        {
            id: 40,
            question: "Design system maintenance qanday amalga oshiriladi?",
            options: [
                "Faqat yangi komponentlar qo'shish",
                "Regular audit, update va documentation",
                "Faqat ranglarni yangilash",
                "Maintenance kerak emas"
            ],
            correct: 1
        },
        {
            id: 41,
            question: "Figmada branch'lar nima uchun ishlatiladi?",
            options: [
                "Faylni nusxalash",
                "Turli versiyalarda parallel ishlash",
                "Export qilish",
                "Comment qoldirish"
            ],
            correct: 1
        },
        {
            id: 42,
            question: "Accessibility audit qanday o'tkaziladi?",
            options: [
                "Faqat ranglarni tekshirish",
                "Contrast, text size, navigation structure",
                "Faqat font family",
                "Audit kerak emas"
            ],
            correct: 1
        },
        {
            id: 43,
            question: "Figmada error state'lar qanday dizayn qilinadi?",
            options: [
                "Faqat qizil rang",
                "Clear messaging, visual cues, action buttons",
                "Faqat matn",
                "Error state kerak emas"
            ],
            correct: 1
        },
        {
            id: 44,
            question: "Mobile-first design approach nima?",
            options: [
                "Faqat mobile dizayn",
                "Mobile dan boshlab desktop ga scale qilish",
                "Faqat desktop dizayn",
                "Approach mavjud emas"
            ],
            correct: 1
        },
        {
            id: 45,
            question: "Component documentation qanday tuziladi?",
            options: [
                "Faqat nom berish",
                "Usage, properties, examples va guidelines",
                "Faqat ranglarni yozish",
                "Documentation kerak emas"
            ],
            correct: 1
        },
        {
            id: 46,
            question: "Figmada A/B testing uchun variant'lar qanday yaratiladi?",
            options: [
                "Faqat rangni o'zgartirish",
                "Turli sahifa versiyalarini yaratish",
                "Faqat matnni o'zgartirish",
                "A/B testing qilib bo'lmaydi"
            ],
            correct: 1
        },
        {
            id: 47,
            question: "Design critique session qanday o'tkaziladi?",
            options: [
                "Faqat individual",
                "Team bilan comments va feedback orqali",
                "Faqat email orqali",
                "Critique kerak emas"
            ],
            correct: 1
        },
        {
            id: 48,
            question: "Figmada dark mode qanday implement qilinadi?",
            options: [
                "Faqat ranglarni o'zgartirish",
                "Color variables va mode switching",
                "Faqat background o'zgartirish",
                "Dark mode qilib bo'lmaydi"
            ],
            correct: 1
        },
        {
            id: 49,
            question: "Client presentation uchun qanday tayyorgarlik ko'rish kerak?",
            options: [
                "Faqat screenshot",
                "Interactive prototype, user flows, rationale",
                "Faqat final design",
                "Tayyorgarlik kerak emas"
            ],
            correct: 1
        },
        {
            id: 50,
            question: "Figmada workflow optimization qanday amalga oshiriladi?",
            options: [
                "Faqat fast computer",
                "Shortcuts, components, automation va best practices",
                "Faqat plugin'lar",
                "Optimization kerak emas"
            ],
            correct: 1
        }
    ]
};

// Global Variables
let currentSection = 'home';
let currentQuestionIndex = 0;
let quizAnswers = [];
let quizStarted = false;
let currentPlatform = 'windows';

// Application Initialization
document.addEventListener('DOMContentLoaded', function() {
    console.log('Application loaded successfully');
    initializeApp();
});

function initializeApp() {
    initializeNavigation();
    initializeLessons();
    initializePractices();
    initializeShortcuts();
    initializeQuiz();
    initializeDailyChallenge();
    
    // Show home section by default
    showSection('home');
}

// Navigation Functions
function initializeNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link[data-section]');
    const heroButtons = document.querySelectorAll('.btn[data-section]');

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Navigation links
    [...navLinks, ...heroButtons].forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showSection(section);
            
            // Close mobile menu
            if (navToggle) {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navToggle && !navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

function showSection(sectionName) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(sectionName);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionName;
        
        // Update navigation active state
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const activeNavLink = document.querySelector(`.nav-link[data-section="${sectionName}"]`);
        if (activeNavLink) {
            activeNavLink.classList.add('active');
        }
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Track section visit
        trackSectionVisit(sectionName);
        
        // Trigger section-specific initialization
        if (sectionName === 'daily') {
            generateDailyChallenge();
        }
    }
}

// Lessons Functions
function initializeLessons() {
    renderLessons();
}

function renderLessons() {
    const lessonsGrid = document.getElementById('lessons-grid');
    if (!lessonsGrid) return;

    lessonsGrid.innerHTML = appData.lessons.map(lesson => `
        <div class="lesson-card">
            <div class="lesson-image">
                <i class="${lesson.icon}"></i>
            </div>
            <div class="lesson-content">
                <span class="lesson-number">Dars ${lesson.id}</span>
                <h3>${lesson.title}</h3>
                <p>${lesson.description}</p>
                <span class="lesson-difficulty difficulty-${lesson.difficulty}">
                    ${getDifficultyText(lesson.difficulty)}
                </span>
            </div>
        </div>
    `).join('');
}

// Practice Functions  
function initializePractices() {
    renderPractices();
}

function renderPractices() {
    const practicesGrid = document.getElementById('practice-grid');
    if (!practicesGrid) return;

    practicesGrid.innerHTML = appData.practices.map(practice => `
        <div class="practice-card">
            <div class="practice-image">
                <i class="${practice.icon}"></i>
            </div>
            <div class="practice-content">
                <h3>${practice.title}</h3>
                <p>${practice.description}</p>
                <div class="practice-actions">
                    <button class="solution-toggle" onclick="toggleSolution(${practice.id})">
                        <i class="fas fa-eye"></i>
                        Yechimni ko'rish
                    </button>
                </div>
                <div class="solution-content" id="solution-${practice.id}">
                    <h4>Yechim:</h4>
                    <p>${practice.solution}</p>
                </div>
            </div>
        </div>
    `).join('');
}

function toggleSolution(practiceId) {
    const solutionContent = document.getElementById(`solution-${practiceId}`);
    const toggleButton = solutionContent.previousElementSibling.querySelector('.solution-toggle');
    
    if (solutionContent.classList.contains('active')) {
        solutionContent.classList.remove('active');
        toggleButton.innerHTML = '<i class="fas fa-eye"></i> Yechimni ko\'rish';
        toggleButton.classList.remove('active');
    } else {
        solutionContent.classList.add('active');
        toggleButton.innerHTML = '<i class="fas fa-eye-slash"></i> Yechimni yashirish';
        toggleButton.classList.add('active');
    }
}

function getDifficultyText(difficulty) {
    switch (difficulty) {
        case 'beginner': return 'Boshlang\'ich';
        case 'intermediate': return 'O\'rta';
        case 'advanced': return 'Ilg\'or';
        default: return difficulty;
    }
}

// Shortcuts Functions
function initializeShortcuts() {
    const shortcutsSearch = document.getElementById('shortcuts-search');
    const platformButtons = document.querySelectorAll('.platform-btn');
    
    if (shortcutsSearch) {
        shortcutsSearch.addEventListener('input', function() {
            filterShortcuts(this.value);
        });
    }

    platformButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            platformButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentPlatform = this.getAttribute('data-platform');
            updateShortcutsDisplay();
        });
    });

    renderShortcuts();
}

function renderShortcuts() {
    const shortcutsTbody = document.getElementById('shortcuts-tbody');
    if (!shortcutsTbody) return;

    shortcutsTbody.innerHTML = appData.shortcuts.map(shortcut => `
        <tr>
            <td>${shortcut.function}</td>
            <td><span class="shortcut-key">${shortcut.windows}</span></td>
            <td><span class="shortcut-key">${shortcut.mac}</span></td>
        </tr>
    `).join('');
}

function filterShortcuts(searchTerm) {
    const rows = document.querySelectorAll('#shortcuts-tbody tr');
    const term = searchTerm.toLowerCase();

    rows.forEach(row => {
        const functionText = row.cells[0].textContent.toLowerCase();
        const windowsShortcut = row.cells[1].textContent.toLowerCase();
        const macShortcut = row.cells[2].textContent.toLowerCase();
        
        if (functionText.includes(term) || windowsShortcut.includes(term) || macShortcut.includes(term)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

function updateShortcutsDisplay() {
    const table = document.getElementById('shortcuts-table');
    const headers = table.querySelectorAll('th');
    const rows = table.querySelectorAll('tbody tr');

    if (currentPlatform === 'windows') {
        headers[1].style.display = '';
        headers[2].style.display = 'none';
        rows.forEach(row => {
            row.cells[1].style.display = '';
            row.cells[2].style.display = 'none';
        });
    } else {
        headers[1].style.display = 'none';
        headers[2].style.display = '';
        rows.forEach(row => {
            row.cells[1].style.display = 'none';
            row.cells[2].style.display = '';
        });
    }
}

// Quiz Functions
function initializeQuiz() {
    const nextBtn = document.getElementById('next-question');
    const prevBtn = document.getElementById('prev-question');
    const submitBtn = document.getElementById('submit-quiz');
    const restartBtn = document.getElementById('restart-quiz');

    if (nextBtn) nextBtn.addEventListener('click', nextQuestion);
    if (prevBtn) prevBtn.addEventListener('click', prevQuestion);
    if (submitBtn) submitBtn.addEventListener('click', submitQuiz);
    if (restartBtn) restartBtn.addEventListener('click', restartQuiz);

    // Initialize quiz data
    currentQuestionIndex = 0;
    quizAnswers = new Array(appData.quizQuestions.length).fill(null);
    quizStarted = false;

    renderQuestion();
}

function renderQuestion() {
    const questionContainer = document.getElementById('question-container');
    const currentQuestionSpan = document.getElementById('current-question');
    const totalQuestionsSpan = document.getElementById('total-questions');
    const progressFill = document.getElementById('progress-fill');
    const prevBtn = document.getElementById('prev-question');
    const nextBtn = document.getElementById('next-question');
    const submitBtn = document.getElementById('submit-quiz');

    if (!questionContainer) return;

    const question = appData.quizQuestions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / appData.quizQuestions.length) * 100;

    questionContainer.innerHTML = `
        <div class="question">
            ${currentQuestionIndex + 1}. ${question.question}
        </div>
        <div class="answers">
            ${question.options.map((option, index) => `
                <label class="answer-option ${quizAnswers[currentQuestionIndex] === index ? 'selected' : ''}">
                    <input type="radio" name="question-${question.id}" value="${index}" 
                           ${quizAnswers[currentQuestionIndex] === index ? 'checked' : ''}
                           onchange="selectAnswer(${index})">
                    ${option}
                </label>
            `).join('')}
        </div>
    `;

    // Update progress and navigation
    if (currentQuestionSpan) currentQuestionSpan.textContent = currentQuestionIndex + 1;
    if (totalQuestionsSpan) totalQuestionsSpan.textContent = appData.quizQuestions.length;
    if (progressFill) progressFill.style.width = `${progress}%`;

    // Update button states
    if (prevBtn) prevBtn.disabled = currentQuestionIndex === 0;
    if (nextBtn) nextBtn.style.display = currentQuestionIndex === appData.quizQuestions.length - 1 ? 'none' : 'inline-flex';
    if (submitBtn) submitBtn.style.display = currentQuestionIndex === appData.quizQuestions.length - 1 ? 'inline-flex' : 'none';
}

function selectAnswer(answerIndex) {
    quizAnswers[currentQuestionIndex] = answerIndex;
    quizStarted = true;
    
    // Update UI
    const options = document.querySelectorAll('.answer-option');
    options.forEach((option, index) => {
        option.classList.toggle('selected', index === answerIndex);
    });
}

function nextQuestion() {
    if (currentQuestionIndex < appData.quizQuestions.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
}

function submitQuiz() {
    const quizContent = document.getElementById('quiz-content');
    const quizResults = document.getElementById('quiz-results');
    
    if (!quizContent || !quizResults) return;

    // Calculate results
    let correctAnswers = 0;
    appData.quizQuestions.forEach((question, index) => {
        if (quizAnswers[index] === question.correct) {
            correctAnswers++;
        }
    });

    const percentage = Math.round((correctAnswers / appData.quizQuestions.length) * 100);
    const incorrectAnswers = appData.quizQuestions.length - correctAnswers;

    // Update results display
    document.getElementById('score-percentage').textContent = `${percentage}%`;
    document.getElementById('correct-answers').textContent = correctAnswers;
    document.getElementById('incorrect-answers').textContent = incorrectAnswers;
    document.getElementById('total-questions-result').textContent = appData.quizQuestions.length;

    // Set score message
    const scoreMessage = document.getElementById('score-message');
    if (percentage >= 90) {
        scoreMessage.textContent = "Ajoyib! Siz Figma bo'yicha expert ekanligingizni ko'rsatdingiz!";
    } else if (percentage >= 70) {
        scoreMessage.textContent = "Yaxshi natija! Figma bo'yicha yaxshi bilimga egasiz.";
    } else if (percentage >= 50) {
        scoreMessage.textContent = "Yomon emas, lekin yanada ko'proq o'rganish kerak.";
    } else {
        scoreMessage.textContent = "Figma bo'yicha ko'proq o'rganishingiz kerak. Darsliklarni ko'rib chiqing!";
    }

    // Show results
    quizContent.style.display = 'none';
    quizResults.style.display = 'block';
    
    // Add success animation
    quizResults.classList.add('success-animation');
    setTimeout(() => {
        quizResults.classList.remove('success-animation');
    }, 600);
}

function restartQuiz() {
    const quizContent = document.getElementById('quiz-content');
    const quizResults = document.getElementById('quiz-results');
    
    // Reset quiz state
    currentQuestionIndex = 0;
    quizAnswers = new Array(appData.quizQuestions.length).fill(null);
    quizStarted = false;

    // Show quiz content
    if (quizContent) quizContent.style.display = 'block';
    if (quizResults) quizResults.style.display = 'none';

    // Render first question
    renderQuestion();
}

// Daily Challenge Functions
function initializeDailyChallenge() {
    const newChallengeBtn = document.getElementById('new-challenge');
    const shareChallengeBtn = document.getElementById('share-challenge');

    if (newChallengeBtn) {
        newChallengeBtn.addEventListener('click', generateDailyChallenge);
    }

    if (shareChallengeBtn) {
        shareChallengeBtn.addEventListener('click', shareChallenge);
    }

    generateDailyChallenge();
}

function generateDailyChallenge() {
    const challengeContainer = document.getElementById('daily-challenge');
    if (!challengeContainer) return;

    // Get random challenge
    const randomIndex = Math.floor(Math.random() * appData.dailyChallenges.length);
    const challenge = appData.dailyChallenges[randomIndex];

    challengeContainer.innerHTML = `
        <div class="challenge-icon">
            <i class="${challenge.icon}"></i>
        </div>
        <h3 class="challenge-title">${challenge.title}</h3>
        <p class="challenge-description">${challenge.description}</p>
        <div class="challenge-meta">
            <span class="challenge-difficulty difficulty-${challenge.difficulty}">
                ${getDifficultyText(challenge.difficulty)}
            </span>
            <span class="challenge-time">
                <i class="fas fa-clock"></i>
                ${challenge.timeEstimate}
            </span>
        </div>
    `;

    // Add animation
    challengeContainer.classList.add('success-animation');
    setTimeout(() => {
        challengeContainer.classList.remove('success-animation');
    }, 600);
}

function shareChallenge() {
    const challengeTitle = document.querySelector('.challenge-title')?.textContent;
    const challengeDescription = document.querySelector('.challenge-description')?.textContent;
    
    if (!challengeTitle || !challengeDescription) return;

    const shareText = `Figma Challenge: ${challengeTitle}\n\n${challengeDescription}\n\n#FigmaChallenge #Design13 #DesignDaily`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Figma Daily Challenge',
            text: shareText,
            url: window.location.href
        }).catch(console.error);
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            // Show success message
            const shareBtn = document.getElementById('share-challenge');
            const originalText = shareBtn.innerHTML;
            shareBtn.innerHTML = '<i class="fas fa-check"></i> Nusxalandi!';
            shareBtn.classList.add('success-animation');
            
            setTimeout(() => {
                shareBtn.innerHTML = originalText;
                shareBtn.classList.remove('success-animation');
            }, 2000);
        }).catch(console.error);
    }
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Performance optimization
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Smooth scrolling for anchor links
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href && href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// Add loading states for interactive elements
function addLoadingState(element) {
    const originalContent = element.innerHTML;
    element.innerHTML = '<span class="loading"></span> Yuklanmoqda...';
    element.disabled = true;
    
    return () => {
        element.innerHTML = originalContent;
        element.disabled = false;
    };
}

// Global error handler for better UX
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
    // Could show user-friendly error message here
});

// Service worker registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker would be registered here for offline functionality
        console.log('Application loaded successfully');
    });
}

// Analytics and tracking (placeholder)
function trackEvent(eventName, eventData = {}) {
    // Analytics tracking would be implemented here
    console.log('Event tracked:', eventName, eventData);
}

// Track section visits
function trackSectionVisit(sectionName) {
    trackEvent('section_visit', { section: sectionName });
}

// Application ready
console.log('Figma Academy application initialized successfully');
