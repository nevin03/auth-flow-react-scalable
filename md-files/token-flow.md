What happens during a 401:
You make a request to fetch some data, and the browser attaches the accessToken cookie.
The backend sees the access token is expired, so it rejects the request and sends back a 401 Unauthorized.
Our Axios interceptor catches this 401 error before your app even realizes it happened.
The interceptor pauses all other outgoing requests and makes a specific POST request to /auth/refresh.
The browser automatically attaches the refreshToken cookie to this /auth/refresh request.
The backend validates the refresh token, generates a new access token, and responds with a new Set-Cookie header.
The interceptor sees the success, unpauses your queue, and retries the original request.
The browser automatically attaches the new access token cookie to this retry request, and it succeeds!
A common security best practice (Path Restriction)
To avoid sending the refresh token with every single request (which is a slight security risk and wastes bandwidth), backend developers usually restrict the Path of the refresh token cookie when they issue it:

Set-Cookie: accessToken=...; HttpOnly; Path=/ (Sent on every request)
Set-Cookie: refreshToken=...; HttpOnly; Path=/api/auth/refresh (Sent only to the refresh endpoint)
If your backend does this, the browser will be smart enough to only send the refresh token when the Axios interceptor makes that specific call to /auth/refresh. But the beautiful part? Your React frontend code doesn't change at all. You just make the request, and the browser handles the cookie paths for you!