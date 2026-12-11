export const authenticationContent = {
  "Authentication overview": {
    "subtitle": "Learn how to manage authentication for your apps and when developing locally.",
    "sections": [
      [
        "App authentication",
        [
          "While building apps on the developer platform, configure authentication based on how you plan to install your app. Local authentication tooling is available through the CLI.",
          "OAuth is used for multiple accounts, while static access tokens are used for a single authorized account."
        ]
      ],
      [
        "OAuth",
        [
          "For distribution across multiple accounts, use OAuth authentication. Host a backend service to initiate authorization and manage tokens securely.",
          "Once the backend is configured, use the access token in the Bearer authorization header.",
          {
            "links": [
              "OAuth quickstart",
              "Working with OAuth"
            ]
          },
          {
            "code": "curl --request GET \\\n  --header \"Authorization: Bearer YOUR_ACCESS_TOKEN\" \\\n  --url \"$API_BASE/crm/objects/2026-09/contacts?limit=10&archived=false\"",
            "name": ""
          },
          "Configure auth.type as oauth and distribution as marketplace or private.",
          {
            "code": "{\n  \"uid\": \"app-with-oauth\",\n  \"type\": \"app\",\n  \"config\": {\n    \"description\": \"Example app configured with oauth\",\n    \"name\": \"oauth-app-example\",\n    \"distribution\": \"private\",\n    \"auth\": {\n      \"type\": \"oauth\",\n      \"redirectUrls\": [\n        \"http://localhost:3000/oauth-callback\"\n      ],\n      \"requiredScopes\": [\n        \"crm.objects.contacts.read\",\n        \"crm.objects.contacts.write\"\n      ],\n      \"optionalScopes\": [],\n      \"conditionallyRequiredScopes\": []\n    },\n    \"permittedUrls\": {\n      \"fetch\": [\n        \"https://api.example.com\"\n      ],\n      \"iframe\": [],\n      \"img\": []\n    },\n    \"support\": {\n      \"supportEmail\": \"support@example.com\",\n      \"documentationUrl\": \"https://example.com/docs\",\n      \"supportUrl\": \"https://example.com/support\"\n    }\n  }\n}",
            "name": "app-hsmeta.json"
          }
        ]
      ],
      [
        "Static auth",
        [
          "For distribution to a single authorized account, use a static auth access token from app settings.",
          {
            "code": "curl --request GET \\\n  --header \"Authorization: Bearer YOUR_ACCESS_TOKEN\" \\\n  --url \"$API_BASE/crm/objects/2026-09/contacts?limit=10&archived=false\"",
            "name": ""
          },
          "Set distribution to private and auth.type to static in app-hsmeta.json.",
          {
            "code": "{\n  \"uid\": \"app-with-static\",\n  \"type\": \"app\",\n  \"config\": {\n    \"description\": \"Example app configured with static\",\n    \"name\": \"static-app-example\",\n    \"distribution\": \"private\",\n    \"auth\": {\n      \"type\": \"static\",\n      \"requiredScopes\": [\n        \"crm.objects.contacts.read\",\n        \"crm.objects.contacts.write\"\n      ],\n      \"optionalScopes\": [],\n      \"conditionallyRequiredScopes\": []\n    },\n    \"permittedUrls\": {\n      \"fetch\": [\n        \"https://api.example.com\"\n      ],\n      \"iframe\": [],\n      \"img\": []\n    },\n    \"support\": {\n      \"supportEmail\": \"support@example.com\",\n      \"documentationUrl\": \"https://example.com/docs\",\n      \"supportUrl\": \"https://example.com/support\"\n    }\n  }\n}",
            "name": "app-hsmeta.json"
          }
        ]
      ],
      [
        "Service keys",
        [
          "Service keys allow direct REST API requests without the CLI. Configure object-specific scopes and rotate keys to keep account data secure.",
          {
            "code": "curl --request GET \\\n  --header \"Authorization: Bearer YOUR_ACCESS_TOKEN\" \\\n  --url \"$API_BASE/crm/objects/2026-09/contacts?limit=10&archived=false\"",
            "name": ""
          },
          {
            "links": [
              "Service keys"
            ]
          }
        ]
      ],
      [
        "Developer API keys",
        [
          "Some developer features require a developer API key. Consult the endpoint reference for its required credentials. Avoid exposing keys in URLs or logs unless the API explicitly requires it.",
          {
            "code": "curl --request POST \"$API_BASE/conversations/custom-channels/2026-03\"",
            "name": ""
          }
        ]
      ],
      [
        "Client credentials",
        [
          "Client credential tokens act on behalf of the app rather than individual users. They are short-lived OAuth 2.0 tokens used for app-level configuration.",
          {
            "code": "curl --request POST \"$API_BASE/oauth/2026-03/token\" \\\n --header \"Content-Type: application/x-www-form-urlencoded\" \\\n --data-urlencode \"grant_type=client_credentials\" \\\n --data-urlencode \"client_id=$CLIENT_ID\" \\\n --data-urlencode \"client_secret=$CLIENT_SECRET\"",
            "name": ""
          }
        ]
      ],
      [
        "Scopes",
        [
          "Specify required permissions in the authentication configuration. For example, crm.objects.contacts.write grants contact write access.",
          {
            "links": [
              "Scopes"
            ]
          }
        ]
      ],
      [
        "Local authentication",
        [
          "Authenticate the CLI before developing or uploading projects locally. Keep personal access keys private."
        ]
      ],
      [
        "Client secret rotation",
        [
          "A client secret is confidential and used for token management and request verification. If compromised, rotate it, update your backend and revoke the old secret."
        ]
      ]
    ]
  },
  "OAuth quickstart": {
    "subtitle": "Learn how to set up OAuth for your app using this quickstart Guide and sample Node.js app.",
    "sections": [
      [
        "Before you get started",
        [
          "Before you can start using OAuth with alchemizetechnologies, you’ll need to have:",
          "An app. Consult the app creation guide to create and customize a new app, or you can get up and running with a boilerplate app using the quickstart guide.",
          "A alchemizetechnologies account to install your app in (you can use an existing account or create a test account)",
          "You must be a Super Admin to install an app in a alchemizetechnologies account."
        ]
      ],
      [
        "How it works",
        [
          "alchemizetechnologies supports the OAuth 2.0 Authorization Code grant type, which can be broken down into four basic steps:",
          "Your app opens a browser window to send the user to the alchemizetechnologies OAuth 2.0 server",
          "The user reviews the requested permissions and grants the app access",
          "The user is redirected back to the app with an authorization code in the query string",
          "The app sends a request to the OAuth 2.0 server to exchange the authorization code for an access token"
        ]
      ],
      [
        "In this guide",
        [
          "Quickstart App: A Node.js demo app that authenticates with alchemizetechnologies’s OAuth 2.0 server",
          "Getting OAuth tokens: How to authorize your app with users",
          "Using OAuth tokens: How to make queries with a token",
          "Refreshing OAuth tokens: How to use the refresh token provided by alchemizetechnologies",
          "All code examples in this guide are written in JavaScript (Node.js)"
        ]
      ],
      [
        "Quickstart app",
        [
          "If this is your first time using OAuth authentication with alchemizetechnologies’s APIs, it’s strongly recommended that you check out the OAuth 2.0 Quickstart App, written in Node.js. This sample app is designed to get you started using OAuth 2.0 as quickly as possible by demonstrating all the steps outlined below in the getting OAuth tokens section below.",
          "Get the quickstart app"
        ]
      ],
      [
        "Getting OAuth tokens",
        [
          "1. Create the authorization URL and direct the user to alchemizetechnologies’s OAuth 2.0 server",
          "When sending a user to alchemizetechnologies’s OAuth 2.0 server, the first step is creating the authorization URL. This will identify your app and define the resources (scopes) it’s requesting access to on behalf of the user. The query parameters you can pass as part of an authorization URL are shown in the table below. For more detailed information on this step, read the reference doc.",
          "Fields marked with * are required.",
          {
            "headers": [
              "Parameter",
              "Description",
              "Example"
            ],
            "rows": [
              [
                "client_id*",
                "The client ID identifies your app. Find it on your app’s settings page.",
                "YOUR_EXAMPLE_ID"
              ],
              [
                "scope*",
                "The scopes your application is requesting, separated by URL-encoded spaces (%20).",
                "oauth%20crm.objects.contacts.read"
              ],
              [
                "redirect_uri*",
                "The URL that the user will be redirected to after they authorize your app for the requested scopes. For production applications, https is required.",
                "https://www.example.com/auth-callback"
              ],
              [
                "optional_scope",
                "The scopes that are optional for your app, and will be dropped if the selected alchemizetechnologies portal does not have access to those products",
                "automation"
              ],
              [
                "state",
                "A unique string value that can be used to maintain the user’s state when they’re redirected back to your app.",
                "WeHH_yy2irpl8UYAvv-my"
              ]
            ]
          },
          "Once you’ve created your URL, start the OAuth connection process by sending the user to it.",
          "The code blocks below provide examples of using different redirect types:",
          "Using a server-side redirect:",
          {
            "code": "// Build the auth URL\nconst authUrl =\n  \"https://app.example.com/oauth/authorize\" +\n  `?client_id=${encodeURIComponent(CLIENT_ID)}` +\n  `&scope=${encodeURIComponent(SCOPES)}` +\n  `&redirect_uri=${encodeURIComponent(REDIRECT_URI)}` +\n  `&state=${encodeURIComponent(STATE)}`;",
            "name": ""
          },
          {
            "code": "// Redirect the user\nreturn res.redirect(authUrl);\nUsing an HTML link:\n<a\n  href=\"https://app.example.com/oauth/authorize?scope=contacts%20social&redirect_uri=https://www.example.com/auth-callback&client_id=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx&state=xxxxxxxx\"\n  >Install</a\n>\nEncoding an additional redirect user state:\nSome apps may need to redirect the user to different locations. For example, an app may wish to redirect users to different subdomains of their integration (e.g. userA.integration.com and userB.integration.com). To do so, use the state parameter to encode more information about the user state:\n1. Generate and store a nonce value for the state parameter.\n2. Store the user’s state in a local datastore using the nonce as its key.\n3. Include the nonce value as the state parameter in the authorization URL.\n4. When the user authenticates and is redirected to your redirect URL, validate the state parameter and use it as the key to retrieve the user state that was stored.\n5. From there, redirect the user as needed (e.g. redirecting again to a user specific URL).\n2. alchemizetechnologies prompts user for consent\nalchemizetechnologies displays a consent window to the user showing the name of your app and a short description of the alchemizetechnologies API services it’s requesting permission to access. The user can then grant access to your app.\nExample installation prompt window\nNote: The user installing the app must have access to all requested scopes. If they don’t have the required access, the installation will fail and they will be directed to an error page. If a user sees this permissions error page, they’ll need to have a Super Admin install the app.\nYour application doesn’t do anything at this stage. Once access is granted, the alchemizetechnologies OAuth 2.0 server will send a request to the callback URI defined in the authorization URL.\n3. Handle the OAuth server response\nWhen the user has completed the consent prompt from Step 2, the OAuth 2.0 server sends a GET request to the redirect URI specified in your authentication URL. If there are no issues and the user approves the access request, the request to the redirect URI will be returned with a code query parameter attached. If the user doesn’t grant access, no request will be sent.\nExample:\napp.get(\"/oauth-callback\", async (req, res) => {\n  if (req.query.code) {\n    // Handle the received code\n  }\n});\n4. Exchange authorization code for tokens\nAfter your app receives an authorization code from the OAuth 2.0 server, it can exchange that code for an access and refresh token by sending a URL-form encoded POST request to https://api.example.com/oauth/v3/token with the values shown below. For more detailed information on this step, consult the API guide.\nParameter\tDescription\tExample\ngrant_type\tMust be authorization_code\tauthorization_code\nclient_id\tYour app’s client ID\t7fff1e36-2d40-4ae1-bbb1-5266d59564fb\nclient_secret\tYour app’s client secret\t7c3ce02c-0f0c-4c9f-9700-92440c9bdf2d\nredirect_uri\tThe redirect URI from when the user authorized your app\thttps://www.example.com/auth-callback\ncode\tThe authorization code received from the OAuth 2.0 server\t5771f587-2fe7-40e8-8784-042fb4bc2c31\nExample:\nconst formData = {\n  grant_type: 'authorization_code',\n  client_id: CLIENT_ID,\n  client_secret: CLIENT_SECRET,\n  redirect_uri: REDIRECT_URI,\n  code: req.query.code\n};",
            "name": ""
          },
          {
            "code": "request.post('https://api.example.com/oauth/v3/token', { form: formData }, (err, data) => {\n  // Handle the returned tokens (e.g., save tokens in a backend database)\n});\nThe body of the token response will include the following properties:\n{\n  \"token_type\": \"bearer\",\n  \"refresh_token\": \"na1-aaaa-bbbb-cccc-dddd-eeeeeeeeeeee\",\n  \"access_token\": \"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\",\n  \"hub_id\": 1234567,\n  \"scopes\": [\n    \"oauth\",\n    \"crm.objects.contacts.write\",\n    \"crm.objects.contacts.read\"\n  ],\n  \"expires_in\": 1800\n}\nPlease note:\nThe access token will expire after the number of seconds given in the expires_in field of the response, currently 30 minutes. For details on getting a new access token, see the refreshing OAuth tokens section below.",
            "name": ""
          }
        ]
      ],
      [
        "Using OAuth tokens",
        [
          "Once the authorization code flow is completed, your app is authorized to make requests on behalf of the user. To do this, provide the access_token that’s returned from the /oauth/v3/token endpoint as a bearer token in the Authorization HTTP header. Specific details can be found in the reference doc.",
          "Example:",
          {
            "code": "request.get(\n  \"https://api.example.com/crm/v3/objects/contacts\",\n  {\n    headers: {\n      Authorization: `Bearer ${ACCESS_TOKEN}`,\n      \"Content-Type\": \"application/json\",\n    },\n  },\n  (err, data) => {\n    // Handle the API response\n  }\n);\nPlease note:\nAccess tokens reflect the scopes requested from the app and do not reflect the permissions or limitations of what a user can do in their alchemizetechnologies account. For example, if a user has permissions to view only owned contacts but authorizes a request for the crm.objects.contacts.read scope, the resulting access token can view all contacts in the account and not only those owned by the authorizing user.",
            "name": ""
          }
        ]
      ],
      [
        "Refreshing OAuth tokens",
        [
          "OAuth access tokens expire periodically. This is to make sure that if they’re compromised, attackers will only have access for a short time. The token’s lifespan in seconds is specified in the expires_in field when an authorization code is exchanged for an access token.",
          "Your app can exchange the received refresh token for a new access token by sending a URL-form encoded POST request to https://api.example.com/oauth/v3/token and provide the values in the table below within the body of your request. For more detailed information on this step, check out the API guide.",
          {
            "headers": [
              "Parameter",
              "Description",
              "Example"
            ],
            "rows": [
              [
                "grant_type",
                "Must be refresh_token",
                "refresh_token"
              ],
              [
                "client_id",
                "Your app’s client ID",
                "YOUR_EXAMPLE_ID"
              ],
              [
                "client_secret",
                "Your app’s client secret",
                "YOUR_EXAMPLE_ID"
              ],
              [
                "redirect_uri",
                "The redirect URI from when the user authorized your app",
                "https://www.example.com/auth-callback"
              ],
              [
                "refresh_token",
                "The refresh token received when the user authorized your app",
                "YOUR_EXAMPLE_ID"
              ]
            ]
          },
          "Example:",
          {
            "code": "const formData = {\n  grant_type: 'refresh_token',\n  client_id: CLIENT_ID,\n  client_secret: CLIENT_SECRET,\n  redirect_uri: REDIRECT_URI,\n  refresh_token: REFRESH_TOKEN\n};",
            "name": ""
          },
          {
            "code": "request.post('https://api.example.com/oauth/v3/token', { form: formData }, (err, data) => {\n  // Handle the returned tokens\n});\nThe body of the token response will resemble the following:\n{\n  \"token_type\": \"bearer\",\n  \"refresh_token\": \"na1-aaaa-bbbb-cccc-dddd-eeeeeeeeeeee\",\n  \"access_token\": \"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx\",\n  \"hub_id\": 1234567,\n  \"scopes\": [\n    \"oauth\",\n    \"crm.objects.contacts.write\",\n    \"crm.objects.contacts.read\"\n  ],\n  \"expires_in\": 1800\n}\nThe new access token can then be used to make calls on behalf of the user. When the new token expires, you can follow the same steps again to retrieve a new one.",
            "name": ""
          }
        ]
      ],
      [
        "Related articles",
        [
          "Working with OAuth",
          "OAuth v3 API guide"
        ]
      ]
    ]
  },
  "Working with OAuth": {
    "subtitle": "OAuth is a secure means of authentication for your app. It uses authorization tokens rather than a password to connect your app to a user account.",
    "sections": [
      [
        "Introduction",
        [
          "OAuth is a secure means of authentication that uses authorization tokens rather than a password to connect your app to a user account. Initiating OAuth access is the first step towards allowing users to install your app in their alchemizetechnologies accounts.",
          "Please note:",
          "Any app designed for installation by multiple alchemizetechnologies accounts or listing on the alchemizetechnologies Marketplace must use OAuth.",
          "Users installing apps in their alchemizetechnologies account must either be a Super Admin or have alchemizetechnologies Marketplace Access permissions."
        ]
      ],
      [
        "Recommended resources",
        [
          "The OAuth Quickstart Guide will get you up and running with a working example app.",
          "You can also check out the blog post linked below for a full walkthrough of how OAuth works and guidance on setting up a backend service for storing OAuth tokens:",
          "Blog Post: Production-Ready OAuth Token Management",
          "Read more on the alchemizetechnologies Developer Blog"
        ]
      ],
      [
        "Set up OAuth authentication",
        [
          "To set up OAuth authentication for your app:",
          "Create a new app. After creating the app, you’ll be able to find the app’s client ID and client secret on the Auth page of your app settings.",
          "Use the client ID along with the query parameters and scopes outlined below in steps 2 and 3, to build your authorization URL.",
          "Your app’s client secret will be used in step 4 below, after the user is redirected back to your app and you’re ready to generate the initial access and refresh tokens.",
          "Send users installing your app to the authorization URL, where they’ll be presented with a screen that allows them to select their account and grant access to your integration. You can set the authorization URL to be for a specific alchemizetechnologies account by adding the account ID between /oauth/ and /authorize, as shown below.",
          "After granting access, they’ll be redirected back to your application via a redirect_uri, which will have a code query parameter appended to it.",
          "Example authorization URLs",
          "Any account: https://app.example.com/oauth/authorize?client_id=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx&scope=contacts%20automation&redirect_uri=https://www.example.com/",
          "Specific account (ID 123456): https://app.example.com/oauth/123456/authorize?client_id=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx&scope=contacts%20automation&redirect_uri=https://www.example.com/",
          "Example redirect URL: https://example.com/?code=xxxx",
          "Example error: https://www.example.com/?error=error_code&error_description=Human%20readable%20description%20of%20the%20error",
          "You’ll then make an API request to /oauth/v3/token with a request body that includes the code, the redirect_uri, your app’s client_id and client_secret, and a grant_type of authorization_code to get an access_token and refresh_token from alchemizetechnologies.",
          "Use the access_token to authenticate any API calls made for that alchemizetechnologies account.",
          "Once the access_token expires, use the refresh_token to generate a new access_token. Learn more about how to refresh an access token.",
          "Please note:",
          "Your app will not appear as a Connected App in a user’s account unless you generate the refresh token and initial access token.",
          "Access tokens reflect the scopes requested from the app and do not reflect the permissions or limitations of what a user can do in their alchemizetechnologies account. For example, if a user has permissions to view only owned contacts but authorizes a request for the crm.objects.contacts.read scope, the resulting access token can view all contacts in the account and not only those owned by the authorizing user."
        ]
      ],
      [
        "Query parameters",
        [
          "The following query parameters are required when building an authorization URL for your app:",
          {
            "headers": [
              "Parameter",
              "Description",
              "How to use"
            ],
            "rows": [
              [
                "client_id",
                "An ID that serves as a unique identifier for your app.",
                "Get this from your app’s Auth settings page (as described above)."
              ],
              [
                "redirect_uri",
                "The URL visitors will be redirected to after granting access to your app.",
                "You’ll also designate this on your app’s Auth settings page. Note: For security reasons, this URL must use https in production. (When testing using localhost, http can be used.) You also must use a domain, as IP addresses are not supported."
              ],
              [
                "scope",
                "A space-separated set of permissions that your app needs access to.",
                "Any scopes that you’ve checked off in your app’s Auth settings will be treated as required, and you’ll need to include them in this parameter or the authorization page will display an error. Additionally, users will get an error if they try to install your app in an account that doesn’t have access to an included scope. Consult the scopes reference documentation for more details about which endpoints can be accessed by specific scopes."
              ]
            ]
          },
          "The following parameters are optional:",
          {
            "headers": [
              "Parameter",
              "How to use",
              "Description"
            ],
            "rows": [
              [
                "optional_scope",
                "A space-separated set of optional permissions for your app.",
                "Optional scopes will be automatically dropped from the authorization request if the user selects a alchemizetechnologies account that doesn’t have access to that tool (e.g., authorizing a Content Hub Enterprise scope in a alchemizetechnologies free account). If you’re using optional scopes, you will need to check the access token or refresh token to see which ones were granted. Check out the reference documentation on scopes for more details."
              ],
              [
                "state",
                "If this parameter is included in the authorization URL, the value will be included in a state query parameter when the user is directed to the redirect_uri.",
                "A string value that can be used to maintain the user’s state when they’re redirected back to your app."
              ]
            ]
          }
        ]
      ],
      [
        "Configure scopes",
        [
          "OAuth requires you to set scopes, or permissions, for your app. Each scope provides access to a set of alchemizetechnologies API endpoints and allows users to grant your app access to specific tools in their alchemizetechnologies account.",
          "You can review your app’s current scopes in the development settings in your alchemizetechnologies account:",
          "In your alchemizetechnologies account, navigate to Development.",
          "In the left sidebar menu, click Projects.",
          "Click the name of the project configured with OAuth authentication.",
          "Under Project Components, click the UID of your app.",
          "Click the Auth tab, then review your app’s required, conditionally required, and optional scopes in the Scopes section.",
          {
            "blank": true
          },
          "To update your app’s scopes, edit the corresponding scopes within the auth property of your app’s app-hsmeta.json file locally, then run the hs project upload command to upload the changes to your account.",
          {
            "code": "{\n  \"uid\": \"oauth-sample-app\",\n  \"type\": \"app\",\n  \"config\": {\n    \"description\": \"An example OAuth app.\",\n    \"name\": \"my first app\",\n    \"logo\": \"/app/app-logo.png\",\n    \"distribution\": \"marketplace\",\n    \"auth\": {\n      \"type\": \"oauth\",\n      \"redirectUrls\": [\"http://localhost:3000/oauth-callback\"],\n      \"requiredScopes\": [\"crm.objects.contacts.read\", \"crm.objects.contacts.write\"],\n      \"optionalScopes\": [],\n      \"conditionallyRequiredScopes\": []\n    },\n    \"permittedUrls\": {\n      \"fetch\": [\"https://api.example.com\"],\n      \"iframe\": [],\n      \"img\": []\n    },\n    \"support\": {\n      \"supportEmail\": \"support@example.com\",\n      \"documentationUrl\": \"https://example.com/docs\",\n      \"supportUrl\": \"https://example.com/support\",\n      \"supportPhone\": \"+18005555555\"\n    }\n  }\n}\nA full list of scopes is available here.",
            "name": ""
          }
        ]
      ],
      [
        "Monitor OAuth installation logs",
        [
          "After you’ve set up the OAuth authentication flow for your app, you can review installation attempts, successes, and failures in your development settings:",
          "In your alchemizetechnologies account, navigate to Development.",
          "In the left sidebar menu, navigate to Monitoring > Logs.",
          "Click the dropdown menu at the top of the page and select the name of your OAuth app.",
          "Click the OAuth tab.",
          "Review all installation events for your app. The following event types are logged:",
          "AUTHORIZATION_REQUEST: logged when a user tries to load the app’s authorization URL in their account. This event will be logged as an error if the app is misconfigured or the user doesn’t have sufficient permissions to install the app.",
          "AUTHORIZATION_GRANT: logged when a user clicks the Connect app button to start the installation process. This will result in alchemizetechnologies generating a code query parameter.",
          "AUTHORIZATION_CODE_EXPIRY: an error that occurs when the auth code expired before the token was exchanged.",
          "TOKEN_EXCHANGE: your OAuth service successfully exchanged the code to get an access token and refresh token. At this point, the app is installed in the user’s account.",
          {
            "blank": true
          },
          "To view more details about a specific event, click the ellipses icon under the Actions column, then select an option:",
          "Open details: open a side panel with more information, including the Account ID, Log ID, Trace ID, and the full error messages",
          "Open tracing: navigate to an error details page, which also provides the sequence of related OAuth events triggered by the same account.",
          "You can use the top dropdown menus to search for specific events by Account ID or Log ID, or filter events by date range.",
          "To export OAuth event data, click Export in the top right. In the dialog box, confirm the date range, then click Export."
        ]
      ],
      [
        "Related articles",
        [
          "OAuth Quickstart guide",
          "OAuth v3 API guide"
        ]
      ]
    ]
  },
  "Service keys": {
    "subtitle": "Learn how to use a service key to streamline access to account data.",
    "sections": [
      [
        "Before you get started",
        [
          "Super admins and users with Developer tools access can manage service keys.",
          {
            "note": "Service keys are for REST API requests only. Use an app for webhooks or UI extensions."
          }
        ]
      ],
      [
        "Limits",
        [
          "The reference describes a combined limit of 100 project-based apps, service keys and MCP connectors per account."
        ]
      ],
      [
        "Create a service key",
        [
          "Open Development → Keys → Service keys. Click Create service key. Enter a name, add scopes, review permissions and confirm.",
          {
            "blank": true
          },
          "Select scopes using Add new scope. Click Update, review selected scopes, and click Create.",
          {
            "blank": true
          }
        ]
      ],
      [
        "Make API requests with your service key",
        [
          "Open the key details. Show and copy the key only when needed. Use it as a Bearer token in your API client.",
          {
            "blank": true
          },
          {
            "code": "curl --request GET \\\n  --header \"Authorization: Bearer YOUR_ACCESS_TOKEN\" \\\n  --url \"$API_BASE/crm/objects/2026-09/contacts?limit=10&archived=false\"",
            "name": ""
          }
        ]
      ],
      [
        "Manage service keys",
        [
          "Open the details page to edit its name or scopes and view request logs.",
          {
            "blank": true
          }
        ]
      ],
      [
        "Rotate a service key",
        [
          "Automatic rotation can be configured every 3, 6 or 12 months. Manual rotation is disabled while automatic rotation is enabled.",
          {
            "blank": true
          },
          "For a compromised key, rotate and expire immediately. For planned rotation, the reference allows seven days to transition; use Expire now or Cancel rotation as appropriate."
        ]
      ],
      [
        "Delete a service key",
        [
          "Click Delete, type the name to confirm, and confirm deletion."
        ]
      ]
    ]
  },
  "Scopes": {
    "subtitle": "Learn about the different scopes available for apps.",
    "sections": [
      [
        "Find required scopes for an endpoint",
        [
          "Check Required Scopes in the API reference or expand Scope requirements in the API guide.",
          {
            "tabs": {
              "API guide": [
                {
                  "blank": true
                }
              ],
              "API reference page": [
                {
                  "blank": true
                }
              ]
            }
          }
        ]
      ],
      [
        "App scope types",
        [
          "Required scopes must be authorized for successful installation. Static auth supports required scopes only.",
          "Conditionally required scopes must be authorized when included in the installation URL. Optional scopes are requested through optional_scope and are not required for installation.",
          {
            "blank": true
          }
        ]
      ],
      [
        "List of available scopes",
        [
          "Reference scope names are shown below. Availability depends on the account tier and actual backend implementation.",
          {
            "scopeTable": [
              [
                "account-info.security.read",
                "Read account security and audit information."
              ],
              [
                "analytics.behavioral_events.send",
                "Send custom event occurrences."
              ],
              [
                "automation",
                "Legacy workflow access."
              ],
              [
                "automation.sequences.enrollments.write",
                "Enroll contacts in sequences."
              ],
              [
                "automation.sequences.read",
                "Read sequences."
              ],
              [
                "behavioral_events.event_definitions.read_write",
                "Manage custom events."
              ],
              [
                "business-intelligence",
                "Legacy reporting access."
              ],
              [
                "business_units_view.read",
                "Read brand data."
              ],
              [
                "cms.domains.read",
                "View domains."
              ],
              [
                "cms.domains.write",
                "Manage domains."
              ],
              [
                "cms.functions.read",
                "View functions."
              ],
              [
                "cms.functions.write",
                "Manage functions."
              ],
              [
                "cms.knowledge_base.articles.read",
                "Read knowledge articles."
              ],
              [
                "cms.membership.access_groups.read",
                "View membership access groups."
              ],
              [
                "cms.membership.access_groups.write",
                "Manage membership access groups."
              ],
              [
                "collector.graphql_query.execute",
                "Execute GraphQL queries."
              ],
              [
                "collector.graphql_schema.read",
                "Read GraphQL schema."
              ],
              [
                "communication_preferences.read",
                "Access communication preferences read."
              ],
              [
                "communication_preferences.read_write",
                "Access communication preferences read write."
              ],
              [
                "communication_preferences.statuses.batch.read",
                "View statuses batch."
              ],
              [
                "communication_preferences.statuses.batch.write",
                "Manage statuses batch."
              ],
              [
                "communication_preferences.write",
                "Access communication preferences write."
              ],
              [
                "content",
                "Access content."
              ],
              [
                "conversations.custom_channels.read",
                "View custom channels."
              ],
              [
                "conversations.custom_channels.write",
                "Manage custom channels."
              ],
              [
                "conversations.read",
                "Access conversations read."
              ],
              [
                "conversations.visitor_identification.tokens.create",
                "Access conversations visitor identification tokens create."
              ],
              [
                "conversations.write",
                "Access conversations write."
              ],
              [
                "crm.data_quality.objects.duplicates.custom_rules.read",
                "Access crm data quality objects duplicates custom rules read."
              ],
              [
                "crm.data_quality.objects.duplicates.read",
                "Access crm data quality objects duplicates read."
              ],
              [
                "crm.dealsplits.read_write",
                "Legacy deal split access."
              ],
              [
                "crm.export",
                "Export CRM records."
              ],
              [
                "crm.import",
                "Import CRM records."
              ],
              [
                "crm.lists.read",
                "Access crm lists read."
              ],
              [
                "crm.lists.write",
                "Access crm lists write."
              ],
              [
                "crm.objects.appointments.read",
                "View appointments."
              ],
              [
                "crm.objects.appointments.sensitive.read",
                "View sensitive appointments data; Enterprise access."
              ],
              [
                "crm.objects.appointments.sensitive.write",
                "Edit sensitive appointments data; Enterprise access."
              ],
              [
                "crm.objects.appointments.write",
                "Manage appointments."
              ],
              [
                "crm.objects.carts.read",
                "View carts."
              ],
              [
                "crm.objects.carts.write",
                "Manage carts."
              ],
              [
                "crm.objects.commercepayments.read",
                "Access crm objects commercepayments read."
              ],
              [
                "crm.objects.companies.highly_sensitive.read",
                "View highly sensitive companies data; Enterprise access."
              ],
              [
                "crm.objects.companies.highly_sensitive.write",
                "Edit highly sensitive companies data; Enterprise access."
              ],
              [
                "crm.objects.companies.read",
                "View companies."
              ],
              [
                "crm.objects.companies.sensitive.read",
                "View sensitive companies data; Enterprise access."
              ],
              [
                "crm.objects.companies.sensitive.write",
                "Edit sensitive companies data; Enterprise access."
              ],
              [
                "crm.objects.companies.write",
                "Manage companies."
              ],
              [
                "crm.objects.contacts.highly_sensitive.read",
                "View highly sensitive contacts data; Enterprise access."
              ],
              [
                "crm.objects.contacts.highly_sensitive.write",
                "Edit highly sensitive contacts data; Enterprise access."
              ],
              [
                "crm.objects.contacts.read",
                "View contacts."
              ],
              [
                "crm.objects.contacts.sensitive.read",
                "View sensitive contacts data; Enterprise access."
              ],
              [
                "crm.objects.contacts.sensitive.write",
                "Edit sensitive contacts data; Enterprise access."
              ],
              [
                "crm.objects.contacts.write",
                "Manage contacts."
              ],
              [
                "crm.objects.courses.read",
                "View courses."
              ],
              [
                "crm.objects.courses.write",
                "Manage courses."
              ],
              [
                "crm.objects.custom.highly_sensitive.read",
                "View highly sensitive custom data; Enterprise access."
              ],
              [
                "crm.objects.custom.highly_sensitive.write",
                "Edit highly sensitive custom data; Enterprise access."
              ],
              [
                "crm.objects.custom.read",
                "View custom."
              ],
              [
                "crm.objects.custom.sensitive.read",
                "View sensitive custom data; Enterprise access."
              ],
              [
                "crm.objects.custom.sensitive.write",
                "Edit sensitive custom data; Enterprise access."
              ],
              [
                "crm.objects.custom.write",
                "Manage custom."
              ],
              [
                "crm.objects.deals.highly_sensitive.read",
                "View highly sensitive deals data; Enterprise access."
              ],
              [
                "crm.objects.deals.highly_sensitive.write",
                "Edit highly sensitive deals data; Enterprise access."
              ],
              [
                "crm.objects.deals.read",
                "View deals."
              ],
              [
                "crm.objects.deals.sensitive.read",
                "View sensitive deals data; Enterprise access."
              ],
              [
                "crm.objects.deals.sensitive.write",
                "Edit sensitive deals data; Enterprise access."
              ],
              [
                "crm.objects.deals.write",
                "Manage deals."
              ],
              [
                "crm.objects.emails.read",
                "Read email engagements."
              ],
              [
                "crm.objects.feedback_submission.read",
                "Access crm objects feedback submission read."
              ],
              [
                "crm.objects.goals.read",
                "Access crm objects goals read."
              ],
              [
                "crm.objects.invoices.read",
                "Access crm objects invoices read."
              ],
              [
                "crm.objects.leads.read",
                "View leads."
              ],
              [
                "crm.objects.leads.write",
                "Manage leads."
              ],
              [
                "crm.objects.line_items.read",
                "View line items."
              ],
              [
                "crm.objects.line_items.write",
                "Manage line items."
              ],
              [
                "crm.objects.listings.read",
                "View listings."
              ],
              [
                "crm.objects.listings.write",
                "Manage listings."
              ],
              [
                "crm.objects.marketing_events.read",
                "View marketing events."
              ],
              [
                "crm.objects.marketing_events.write",
                "Manage marketing events."
              ],
              [
                "crm.objects.orders.read",
                "View orders."
              ],
              [
                "crm.objects.orders.write",
                "Manage orders."
              ],
              [
                "crm.objects.owners.read",
                "Read CRM owners."
              ],
              [
                "crm.objects.partner-clients.read",
                "View partner-clients."
              ],
              [
                "crm.objects.partner-clients.write",
                "Manage partner-clients."
              ],
              [
                "crm.objects.partner-services.read",
                "View partner-services."
              ],
              [
                "crm.objects.partner-services.write",
                "Manage partner-services."
              ],
              [
                "crm.objects.quotes.read",
                "View quotes."
              ],
              [
                "crm.objects.quotes.write",
                "Manage quotes."
              ],
              [
                "crm.objects.services.read",
                "View services."
              ],
              [
                "crm.objects.services.write",
                "Manage services."
              ],
              [
                "crm.objects.subscriptions.read",
                "Access crm objects subscriptions read."
              ],
              [
                "crm.objects.tickets.highly_sensitive.read",
                "View highly sensitive tickets data; Enterprise access."
              ],
              [
                "crm.objects.tickets.highly_sensitive.write",
                "Edit highly sensitive tickets data; Enterprise access."
              ],
              [
                "crm.objects.tickets.read",
                "View tickets."
              ],
              [
                "crm.objects.tickets.sensitive.read",
                "View sensitive tickets data; Enterprise access."
              ],
              [
                "crm.objects.tickets.sensitive.write",
                "Edit sensitive tickets data; Enterprise access."
              ],
              [
                "crm.objects.tickets.write",
                "Manage tickets."
              ],
              [
                "crm.objects.users.read",
                "View users."
              ],
              [
                "crm.objects.users.write",
                "Manage users."
              ],
              [
                "crm.pipelines.orders.read",
                "View orders."
              ],
              [
                "crm.pipelines.orders.write",
                "Manage orders."
              ],
              [
                "crm.schemas.appointments.read",
                "View appointments."
              ],
              [
                "crm.schemas.appointments.write",
                "Manage appointments."
              ],
              [
                "crm.schemas.carts.read",
                "View carts."
              ],
              [
                "crm.schemas.carts.write",
                "Manage carts."
              ],
              [
                "crm.schemas.commercepayments.read",
                "Access crm schemas commercepayments read."
              ],
              [
                "crm.schemas.companies.read",
                "View companies."
              ],
              [
                "crm.schemas.companies.write",
                "Manage companies."
              ],
              [
                "crm.schemas.contacts.read",
                "View contacts."
              ],
              [
                "crm.schemas.contacts.write",
                "Manage contacts."
              ],
              [
                "crm.schemas.courses.read",
                "View courses."
              ],
              [
                "crm.schemas.courses.write",
                "Manage courses."
              ],
              [
                "crm.schemas.custom.read",
                "View custom."
              ],
              [
                "crm.schemas.custom.write",
                "Manage custom."
              ],
              [
                "crm.schemas.deals.read",
                "View deals."
              ],
              [
                "crm.schemas.deals.write",
                "Manage deals."
              ],
              [
                "crm.schemas.emails.read",
                "Read email property settings."
              ],
              [
                "crm.schemas.invoices.read",
                "View invoices."
              ],
              [
                "crm.schemas.invoices.write",
                "Manage invoices."
              ],
              [
                "crm.schemas.line_items.read",
                "Access crm schemas line items read."
              ],
              [
                "crm.schemas.listings.read",
                "View listings."
              ],
              [
                "crm.schemas.listings.write",
                "Manage listings."
              ],
              [
                "crm.schemas.orders.read",
                "View orders."
              ],
              [
                "crm.schemas.orders.write",
                "Manage orders."
              ],
              [
                "crm.schemas.quotes.read",
                "View quotes."
              ],
              [
                "crm.schemas.quotes.write",
                "Manage quotes."
              ],
              [
                "crm.schemas.services.read",
                "View services."
              ],
              [
                "crm.schemas.services.write",
                "Manage services."
              ],
              [
                "crm.schemas.subscriptions.read",
                "View subscriptions."
              ],
              [
                "crm.schemas.subscriptions.write",
                "Manage subscriptions."
              ],
              [
                "crm.smart_transfer.audit.read",
                "View audit."
              ],
              [
                "crm.smart_transfer.audit.write",
                "Manage audit."
              ],
              [
                "crm.smart_transfer.revert.read",
                "View revert."
              ],
              [
                "crm.smart_transfer.revert.write",
                "Manage revert."
              ],
              [
                "crm.smart_transfer.transfer.read",
                "View transfer."
              ],
              [
                "crm.smart_transfer.transfer.write",
                "Manage transfer."
              ],
              [
                "developer.webhooks_journal.read",
                "Access developer webhooks journal read."
              ],
              [
                "developer.webhooks_journal.snapshots.read",
                "View snapshots."
              ],
              [
                "developer.webhooks_journal.snapshots.write",
                "Manage snapshots."
              ],
              [
                "developer.webhooks_journal.subscriptions.read",
                "View subscriptions."
              ],
              [
                "developer.webhooks_journal.subscriptions.write",
                "Manage subscriptions."
              ],
              [
                "external_integrations.forms.access",
                "Access external integrations forms access."
              ],
              [
                "files",
                "Access files."
              ],
              [
                "files.delete",
                "Access files delete."
              ],
              [
                "files.read",
                "Access files read."
              ],
              [
                "files.ui_hidden.read",
                "Access files ui hidden read."
              ],
              [
                "files.ui_hidden.write",
                "Access files ui hidden write."
              ],
              [
                "files.write",
                "Access files write."
              ],
              [
                "forms",
                "Forms API access."
              ],
              [
                "forms-uploaded-files",
                "Access form uploads."
              ],
              [
                "hubdb",
                "Access hubdb."
              ],
              [
                "hubdb.rows.read",
                "View rows."
              ],
              [
                "hubdb.rows.write",
                "Manage rows."
              ],
              [
                "hubdb.tables.publish",
                "Access hubdb tables publish."
              ],
              [
                "hubdb.tables.read",
                "View tables."
              ],
              [
                "hubdb.tables.write",
                "Manage tables."
              ],
              [
                "marketing-email",
                "Marketing email access."
              ],
              [
                "marketing.campaigns.read",
                "View campaigns."
              ],
              [
                "marketing.campaigns.revenue.read",
                "Access marketing campaigns revenue read."
              ],
              [
                "marketing.campaigns.write",
                "Manage campaigns."
              ],
              [
                "media_bridge.read",
                "Access media bridge read."
              ],
              [
                "media_bridge.write",
                "Access media bridge write."
              ],
              [
                "oauth",
                "Basic OAuth permission."
              ],
              [
                "revenue.contracts.read",
                "Access revenue contracts read."
              ],
              [
                "revenue.contracts.write",
                "Access revenue contracts write."
              ],
              [
                "sales-email-read",
                "Read sales email engagements."
              ],
              [
                "scheduler.meetings.meeting-link.read",
                "Read meeting links."
              ],
              [
                "settings.billing.write",
                "Manage billing settings."
              ],
              [
                "settings.currencies.read",
                "View currencies."
              ],
              [
                "settings.currencies.write",
                "Manage currencies."
              ],
              [
                "settings.users.read",
                "View users."
              ],
              [
                "settings.users.teams.read",
                "View users teams."
              ],
              [
                "settings.users.teams.write",
                "Manage users teams."
              ],
              [
                "settings.users.write",
                "Manage users."
              ],
              [
                "tax_rates.read",
                "Read tax rates."
              ],
              [
                "tickets",
                "Legacy ticket access."
              ],
              [
                "tickets.highly_sensitive",
                "Legacy highly sensitive ticket access."
              ],
              [
                "tickets.sensitive",
                "Legacy sensitive ticket access."
              ],
              [
                "timeline",
                "Legacy timeline events."
              ],
              [
                "transactional-email",
                "Manage transactional emails."
              ]
            ]
          },
          {
            "note": "Scopes without a corresponding API in the supplied reference: cms.knowledge_base.articles.write, cms.knowledge_base.articles.publish, cms.knowledge_base.settings.read, cms.knowledge_base.settings.write, ctas.read."
          }
        ]
      ],
      [
        "Deprecated scopes",
        [
          "accounting, actions, e-commerce, integration-sync, social."
        ]
      ]
    ]
  },
  "Request validation": {
    "subtitle": "An overview of validating requests originating from the platform to your backend service.",
    "sections": [
      [
        "Validate the v3 request signature",
        [
          "Validate the timestamp (reject requests outside five minutes), canonicalize the request URI as required, concatenate method + URI + raw body + timestamp, calculate HMAC SHA-256 using the app secret, Base64 encode and compare in constant time.",
          {
            "headers": [
              "Encoded value",
              "Decoded value"
            ],
            "rows": [
              [
                "%3A",
                ":"
              ],
              [
                "%2F",
                "/"
              ],
              [
                "%3F",
                "?"
              ],
              [
                "%40",
                "@"
              ],
              [
                "%21",
                "!"
              ],
              [
                "%24",
                "$"
              ],
              [
                "%27",
                "'"
              ],
              [
                "%28",
                "("
              ],
              [
                "%29",
                ")"
              ],
              [
                "%2A",
                "*"
              ],
              [
                "%2C",
                ","
              ],
              [
                "%3B",
                ";"
              ]
            ]
          }
        ]
      ],
      [
        "v3 request signature examples",
        [
          {
            "note": "Server-side examples assume a trusted canonical URI, raw request body and validated timestamp. Never use client secrets in React."
          },
          {
            "tabs": {
              "Node.js": [
                {
                  "code": "const expected = crypto.createHmac(\"sha256\", process.env.CLIENT_SECRET)\n  .update(method + uri + rawBody + timestamp).digest(\"base64\");\nconst a = Buffer.from(expected);\nconst b = Buffer.from(signature);\nconst valid = a.length === b.length && crypto.timingSafeEqual(a,b);",
                  "name": ""
                }
              ],
              "Java": [
                {
                  "code": "Mac mac = Mac.getInstance(\"HmacSHA256\");\nmac.init(new SecretKeySpec(secretBytes, \"HmacSHA256\"));\nbyte[] expected = Base64.getEncoder().encode(mac.doFinal(sourceBytes));\nboolean valid = MessageDigest.isEqual(expected, signatureBytes);",
                  "name": ""
                }
              ],
              "PHP": [
                {
                  "code": "$expected = base64_encode(hash_hmac(\"sha256\", $source, $secret, true));\n$valid = hash_equals($expected, $signature);",
                  "name": ""
                }
              ]
            }
          }
        ]
      ],
      [
        "Validate requests using the v2 request signature",
        [
          "For legacy v2 requests, calculate SHA-256 of client secret + HTTP method + URI + raw body. Match the original URL and query parameter order."
        ]
      ],
      [
        "Example for a GET request",
        [
          {
            "code": "SHA256(CLIENT_SECRET + \"GET\" + REQUEST_URI)",
            "name": ""
          }
        ]
      ],
      [
        "Example for a POST request",
        [
          {
            "code": "SHA256(CLIENT_SECRET + \"POST\" + REQUEST_URI + RAW_BODY)",
            "name": ""
          }
        ]
      ],
      [
        "v2 request signature examples",
        [
          {
            "tabs": {
              "Node.js": [
                {
                  "code": "const expected = crypto.createHash(\"sha256\").update(secret + method + uri + rawBody).digest(\"hex\");",
                  "name": ""
                }
              ],
              "Java": [
                {
                  "code": "byte[] expected = MessageDigest.getInstance(\"SHA-256\").digest(sourceBytes);",
                  "name": ""
                }
              ]
            }
          }
        ]
      ],
      [
        "Validate requests using the v1 request signature",
        [
          "Legacy v1 requests use SHA-256 of client secret + raw request body."
        ]
      ],
      [
        "v1 request signature examples",
        [
          {
            "tabs": {
              "Node.js": [
                {
                  "code": "crypto.createHash(\"sha256\").update(secret + rawBody).digest(\"hex\")",
                  "name": ""
                }
              ],
              "Java": [
                {
                  "code": "MessageDigest.getInstance(\"SHA-256\").digest(sourceBytes)",
                  "name": ""
                }
              ],
              "Python": [
                {
                  "code": "hashlib.sha256((secret + raw_body).encode()).hexdigest()",
                  "name": ""
                }
              ],
              "Ruby": [
                {
                  "code": "Digest::SHA256.hexdigest(secret + raw_body)",
                  "name": ""
                }
              ]
            }
          }
        ]
      ]
    ]
  },
  "User-level apps": {
    "subtitle": "Learn how to manage user API access in your app using user-level access.",
    "sections": [
      [
        "User-level vs. account-level access",
        [
          "Account-level access provides uniform app permissions. User-level access associates features and API access with individual user permissions. Choose the model appropriate to your integration."
        ]
      ],
      [
        "Set up user-level access for your app",
        [
          {
            "code": "{\n  \"name\": \"my_user_level_access_project\",\n  \"srcDir\": \"src\",\n  \"platformVersion\": \"2026.09\"\n}",
            "name": "hsproject.json"
          },
          {
            "code": "{\n  \"uid\": \"your-app-uid\",\n  \"type\": \"app\",\n  \"config\": {\n    \"name\": \"Your App Name\",\n    \"distribution\": \"marketplace\",\n    \"isUserLevel\": true,\n    \"auth\": {\n      \"type\": \"oauth\",\n      \"redirectUrls\": [\n        \"http://localhost:4000/oauth2/callback\"\n      ]\n    }\n  }\n}",
            "name": "app-hsmeta.json"
          },
          "Set isUserLevel to true. False or omitted means account-level access.",
          {
            "note": "The supplied reference requires a new app when switching an existing account-level app to user-level access."
          }
        ]
      ],
      [
        "Supported platform features",
        [
          {
            "headers": [
              "Feature",
              "Account-level",
              "User-level"
            ],
            "rows": [
              [
                "APIs",
                "Yes",
                "Partial"
              ],
              [
                "MCP",
                "Yes",
                "Yes"
              ],
              [
                "App pages",
                "Yes",
                "Partial"
              ],
              [
                "App cards",
                "Yes",
                "No"
              ],
              [
                "App settings",
                "Yes",
                "Partial"
              ],
              [
                "fetch()",
                "Yes",
                "Yes"
              ],
              [
                "UIE hooks",
                "Yes",
                "Yes"
              ],
              [
                "Serverless functions",
                "Yes",
                "No"
              ],
              [
                "Webhooks",
                "Yes",
                "No"
              ],
              [
                "Custom workflow actions",
                "Yes",
                "No"
              ],
              [
                "Agent tools",
                "Yes",
                "No"
              ],
              [
                "App events",
                "Yes",
                "No"
              ],
              [
                "App objects",
                "Yes",
                "No"
              ],
              [
                "CMS",
                "Yes",
                "No"
              ],
              [
                "SCIM",
                "Yes",
                "No"
              ]
            ]
          },
          "Only OAuth supports user-level access."
        ]
      ],
      [
        "UI extension point support",
        [
          "For app pages and settings, use a separate backend to isolate each user installation."
        ]
      ],
      [
        "API support",
        [
          {
            "accordion": {
              "2027-03 beta — Meetings": "Meetings scheduler",
              "2027-03 beta — Reporting": "Reporting",
              "2026-09 — Automation": "Sequences: create enrollments and manage definitions. Read, unenroll and pause are not supported.",
              "2026-09 — CRM": "Appointments, associations (single record only), calls, carts, payments, subscriptions, companies, contacts, contracts, courses, custom objects, deals, discounts, emails, fees, feedback, forecasts (read only), goals, invoices, line items, listings, tickets, leads, meetings, notes, orders, partner clients, partner services, price books (read only), pipelines (read only), products, projects, quotes, services, tasks, taxes.",
              "2026-09 — Sales": "Email templates"
            }
          },
          {
            "note": "Exceptions include cpq.quote_templates.read, cpq.quotes.read, cpq.quotes.write, marketing.lead_scoring.read, marketing.lead_scoring.write and crm.schemas.custom.write."
          }
        ]
      ]
    ]
  }
};