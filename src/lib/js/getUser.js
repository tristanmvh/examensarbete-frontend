//Get current user

export default async () => {
    try {
        const request = new Request("/api/auth.php");

        const res = await fetch(request);

        if (res.ok) {
            return await res.json();
        } else {
            return false
        }
    } catch(error) {
        return false;
    }

}