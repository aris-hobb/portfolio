import { Cookies } from 'react-cookie';

// 1. Inisialisasi universal cookies instance dari react-cookie
const reactCookiesInstance = new Cookies();

export class BaseCookies {
    constructor(name, value) {
        this.name = name;
        this.value = value;
        this.maxAge = null;
        this.secure = false;
        this.sameSite = "Lax"; 
        this.domain = "";
        this.path = "/";
    }
}

export class CookieBuilder {
    constructor(name, value) { 
        this.cookie = new BaseCookies(name, value); 
    }
    
    setDuration(days) { this.cookie.maxAge = days * 24 * 60 * 60; return this; }
    makeSecure() { this.cookie.secure = true; return this; }
    setSameSite(policy) { this.cookie.sameSite = policy; return this; }
    setDomain(domain) { this.cookie.domain = domain; return this; }
    setPath(path) { this.cookie.path = path; return this; }
    build() { return this.cookie; }
}

export class CookieManager {
    constructor() {
        if (CookieManager.instance) { return CookieManager.instance; }
        CookieManager.instance = this;
    }

    save(cookieObject) {
        // react-cookie menerima objek opsi konfigurasi secara langsung
        const options = {
            path: cookieObject.path,
            sameSite: cookieObject.sameSite.toLowerCase(), // react-cookie sensitif huruf kecil (lax, strict, none)
            secure: cookieObject.secure,
        };

        if (cookieObject.maxAge) options.maxAge = cookieObject.maxAge;
        if (cookieObject.domain) options.domain = cookieObject.domain;

        reactCookiesInstance.set(cookieObject.name, cookieObject.value, options);
        console.log(`[Cookie Saved via react-cookie]: ${cookieObject.name}`);
    }

    get(name) {
        // react-cookie secara otomatis menangani pengecekan lingkungan (SSR / CSR)
        const value = reactCookiesInstance.get(name);
        console.log(`[Cookie Fetch via react-cookie]: Mencari cookie ${name}`);
        return value || null;
    }

    // Menambahkan method delete yang memanfaatkan library react-cookie
    delete(name, path = "/") {
        reactCookiesInstance.remove(name, { path });
        console.log(`[Cookie Deleted via react-cookie]: ${name}`);
    }
}

export class GoogleCookieFactory {
    static createCookie(purpose, name, value) {
        switch (purpose.toLowerCase()) {
            case "auth":
                return new CookieBuilder(name, value)
                    .setDuration(30)
                    .makeSecure()
                    .setSameSite("Lax") 
                    .build();

            case "analytics":
                return new CookieBuilder(name, value)
                    .setDuration(365)
                    .setSameSite("Lax")
                    .build();

            case "preference":
                return new CookieBuilder(name, value)
                    .setDuration(90)
                    .setSameSite("Lax")
                    .build();

            case "location":
                return new CookieBuilder(name, value)
                    .setDuration(7)
                    .setSameSite("Lax")
                    .build();

            default:
                return new CookieBuilder(name, value).build();
        }
    }
}
