export async function fetchUserInfo(request, signal) {
    const response = await fetch("https://ldapapi.murph.local/user/user-info/v3", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        cache: "no-store",
        body: JSON.stringify(request),
        signal
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `Request failed (${response.status}).`);
    }

    return await response.json();
}