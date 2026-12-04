import Tool from "./Tool";

class EraserTool extends Tool {
	constructor(paintRendererRef) {
		super(paintRendererRef);
		this.isErasing = false;
		this.lastPixel = null;
	}

	onMousePressBegin(event) {
		if (event.button !== 0) {
			return;
		}

		this.isErasing = true;
		this.lastPixel = this.paintRendererRef.current.getPixelFromMousePosition(event);

		const [x, y] = this.lastPixel;
		this.paintRendererRef.current.erasePixel(x, y);
	}

	onMousePressLeave(event) {
		this.isErasing = false;
		this.lastPixel = null;
	}

	onMouseMove(event) {
		if (!this.isErasing) {
			return;
		}

		if (!(event.buttons & 1)) {
			this.onMousePressLeave(event);
			return;
		}

		const [lastX, lastY] = this.lastPixel;
		const [x, y] = this.paintRendererRef.current.getPixelFromMousePosition(event, false);

		this.paintRendererRef.current.getPixelsInLine(lastX, lastY, x, y).forEach(([pixelX, pixelY]) => {
			this.paintRendererRef.current.erasePixel(pixelX, pixelY);
		});

		this.lastPixel = [x, y];
	}

	onToolActivated() {
		document.body.style.cursor = "url('./icons/mspaint-eraser.png') 1 16, auto";
	}

	onToolDisabled() {
		this.onMousePressLeave();
		document.body.style.cursor = "default";
	}
}

export default EraserTool;
