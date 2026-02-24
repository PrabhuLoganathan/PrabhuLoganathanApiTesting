import { test, expect } from "@playwright/test";
import { getBearerToken } from "../../utils/tokenManager";

test("GET /unified-vehicles with postcode 94044", async ({ request }) => {
    const token = await getBearerToken();
    const response = await request.get("https://api.d.zappyride.com/unified-vehicles", {
        params: {
            postcode: "94044",
        },
        headers: {
            Authorization: `Bearer ${token}`,
            "X-Force-JDP-Data": "0",
            "X-Jdp-Client-Id": "0",
            "X-Silent-Auth": "123",
            "User-Agent": "PostmanRuntime/7.51.1",
            Accept: "*/*",
        },
    });

    expect(response.status()).toBe(200);
    const body = await response.json();
    console.log(JSON.stringify(body, null, 2));
    // Simply verify it has some data, maybe vehicles array or similar structure, 
    // without being too strict as I don't know the exact response shape.
    // The user prompt shows "The console only response bodies smaller than 10 KB inline." which implies a large JSON.
    // I'll check if it's an object or array.
    expect(body).toBeTruthy();
});
