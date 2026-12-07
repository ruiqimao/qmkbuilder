const React = require('react');

const Files = require('files');
const Utils = require('utils');

const C = require('const');

class Compile extends React.Component {

	constructor(props) {
		super(props);

		// Bind functions.
		this.downloadZip = this.downloadZip.bind(this);
	}

	downloadZip() {
		const state = this.props.state;
		const keyboard = state.keyboard;

		// Generate source files.
		const files = Files.generate(keyboard);

		// Get the firmware stencil.
		JSZipUtils.getBinaryContent('/files/firmware.zip', (err, data) => {
			if (err) {
				console.error(err);
				state.error('Unable to retrieve files');
				return;
			}

			JSZip.loadAsync(data).then(zip => {
				// Insert the files.
				for (const file in files) {
					zip.file(file, files[file]);
				}

				// Download the file.
				zip.generateAsync({ type: 'blob' }).then(blob => {
					// Generate a friendly name.
					const friendly = keyboard.settings.name ? Utils.generateFriendly(keyboard.settings.name) : 'layout';

					saveAs(blob, friendly + '.zip');
				}).catch(e => {
					console.error(err);
					state.error('Unable to generate files');
				});
			}).catch(e => {
				console.error(err);
				state.error('Unable to retrieve files');
			});
		});
	}

	render() {
		const state = this.props.state;
		const keyboard = state.keyboard;

		return <div className='pane-compile'>
			<div className='notice'>
				The online firmware compilation service has been permanently shut down for
				security reasons, as this site is no longer maintained. You can still
				design your keyboard above and download the source files to compile them
				locally with <a href='https://docs.qmk.fm' target='_blank'>QMK</a>, or use
				the official <a href='https://configurator.qmk.fm' target='_blank'>QMK
				Configurator</a>, which compiles firmware entirely in your browser.
			</div>
			Download the .zip source files and compile them locally with QMK.
			<div style={{ height: '0.5rem' }}/>
			<button
				className='light'
				disabled={ !keyboard.valid }
				onClick={ this.downloadZip }>
				Download .zip
			</button>
			<div style={{ height: '1.5rem' }}/>
			The .hex download has been disabled.
			<div style={{ height: '0.5rem' }}/>
			<button
				disabled={ true }>
				Download .hex
			</button>
		</div>;
	}

}

module.exports = Compile;