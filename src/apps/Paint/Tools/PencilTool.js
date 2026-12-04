import Tool from "./Tool";

class PencilTool extends Tool {
	constructor(paintRendererRef) {
		super(paintRendererRef);
		this.isDrawing = false;
		this.lastPixel = null;
	}

	onMousePressBegin(event) {
		if (event.button !== 0) {
			return;
		}

		this.isDrawing = true;
		this.lastPixel = this.paintRendererRef.current.getPixelFromMousePosition(event);

		const [x, y] = this.lastPixel;
		this.paintRendererRef.current.paintPixel(x, y);
	}

	onMousePressLeave(event) {
		this.isDrawing = false;
		this.lastPixel = null;
	}

	onMouseMove(event) {
		if (!this.isDrawing) {
			return;
		}

		if (!(event.buttons & 1)) {
			this.onMousePressLeave(event);
			return;
		}

		const [lastX, lastY] = this.lastPixel;
		const [x, y] = this.paintRendererRef.current.getPixelFromMousePosition(event, false);

		this.paintRendererRef.current.getPixelsInLine(lastX, lastY, x, y).forEach(([pixelX, pixelY]) => {
			this.paintRendererRef.current.paintPixel(pixelX, pixelY);
		});

		this.lastPixel = [x, y];
	}

	onToolActivated() {
		document.body.style.cursor = "url('./icons/mspaint-pencil.png') 4 19, auto";
	}

	onToolDisabled() {
		this.onMousePressLeave();
		document.body.style.cursor = "default";
	}
}

export default PencilTool;
