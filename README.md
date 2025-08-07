# JWT Extractor
A simple chrome extension to extract JWT tokens from the active tab.
It is meant to support developers in debugging and testing applications that use JWT for authentication.

## Features

- Extract JWTs from cookies
- Extract JWTs from local storage (not yet implemented)
- Extract JWTs from session storage (not yet implemented)
- Display JWT claims in a user-friendly format

## Installation
1. Clone the repository:
    ```bash
    git clone https://github.com/thetodd/chrome-jwt-extractor.git
    cd chrome-jwt-extractor
    ```
2. Open Chrome and navigate to `chrome://extensions`.
3. Enable "Developer mode" in the top right corner.
4. Click on "Load unpacked" and select the directory where you cloned the repository.
5. The extension should now be installed and ready to use.

## Usage
1. Click on the JWT Extractor icon in the Chrome toolbar.
2. The extension will scan the active tab for JWT tokens in cookies and display them.
3. Click on a JWT to view its claims in a formatted manner.

## Contributing
Contributions are welcome! Please fork the repository and submit a pull request with your changes.

## License
This project is licensed under the MIT License. See the [LICENSE](LICENSE.md) file for details.