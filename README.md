# Keyboard Firmware Builder

## Life Support

On 13 March 2021, kbfirmware.com was shut down due to a lack of users, but has been brought back online after additional consideration.

However, it should be considered end of life, as there will be no additional development and **may stop working at any time**.

### Server-Side Compilation Removed

The `/build` route, which compiled user-submitted C source files on the server, has been removed permanently. That endpoint executed arbitrary untrusted code (and contained path traversal bugs), which is not something a maintained service should expose, and this project is no longer maintained.

The interface is preserved as a non-functional archive. Users can still design keyboard layouts and download the generated source files as a `.zip` (entirely client-side) to compile locally with QMK, or use the official [QMK Configurator](https://configurator.qmk.fm), which compiles firmware in the browser via WebAssembly.

### Docker Image

The latest image of kbfirmware.com is available as a Docker image, available at https://hub.docker.com/repository/docker/ruiqimao/kbfirmware.

The image is a multi-stage build: the frontend is bundled with Node.js at
build time, and the resulting static files are served by nginx on port 80.
No environment variables are required.

## Setup

To set up the project for development, run `npm install` in the root of the project to install dependencies.

Create a `local.json` file in `src/const`, in the format:

    {
		"PRESETS": "URL to static/presets folder"
	}

## Compiling

To compile, run `npm run build`.

## Deploying

To deploy a production version of the application, run `npm run deploy`.

## License

Keyboard Firmware Builder is under the GNU GPL v3 license. The license information for QMK Firmware can be found at https://qmk.fm/license/.
