class Algorithm {
    constructor(canvas) {
        this.canvas = canvas;
        this.context = canvas.getContext('2d');
        this.constraints = [];
        this.solution = null;
        this.compressedData = null;
    }

    solve(constraints) {
        this.constraints = constraints.split(/AND|OR|NOT/).map(s => s.trim());

        // Mock solution for demonstration purposes
        this.solution = {};
        for (const variable of this.constraints) {
            if (variable && !this.solution.hasOwnProperty(variable)) {
                this.solution[variable] = Math.random() > 0.5;
            }
        }

        this.drawVisualization();
        return this.solution;
    }

    compress() {
        if (!this.solution) {
            throw new Error("No solution available to compress.");
        }

        const frequencyTable = {};
        for (const [key, value] of Object.entries(this.solution)) {
            const symbol = `${key}:${value ? 1 : 0}`;
            frequencyTable[symbol] = (frequencyTable[symbol] || 0) + 1;
        }

        const totalCount = Object.values(frequencyTable).reduce((sum, count) => sum + count, 0);
        const entropy = -Object.values(frequencyTable).reduce((sum, count) => {
            const probability = count / totalCount;
            return sum + probability * Math.log2(probability);
        }, 0);

        const compressed = Object.entries(this.solution).map(([key, value]) => `${key}:${value ? 1 : 0}`).join(';');
        this.compressedData = { compressed, entropy };

        this.drawVisualization();
        return this.compressedData;
    }

    reset() {
        this.constraints = [];
        this.solution = null;
        this.compressedData = null;
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    drawVisualization() {
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Basic visualization for demonstration
        this.context.fillStyle = 'black';
        this.context.font = '16px Arial';
        this.context.fillText('Constraints: ' + this.constraints.join(', '), 10, 20);

        if (this.solution) {
            this.context.fillText('Solution: ' + JSON.stringify(this.solution), 10, 50);
        }

        if (this.compressedData) {
            this.context.fillText(`Compressed: ${this.compressedData.compressed}`, 10, 80);
            this.context.fillText(`Entropy: ${this.compressedData.entropy.toFixed(2)}`, 10, 110);
        }
    }
}