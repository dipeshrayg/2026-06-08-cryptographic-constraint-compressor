# Cryptographic Constraint Compressor

A novel hybrid constraint-solving and compression algorithm demonstration. This project combines the power of DPLL with Conflict-Driven Clause Learning (CDCL) and entropy-based optimization to solve logical constraints and produce compressed outputs. It serves as both an educational tool and a demonstration of the potential applications of this algorithm in cryptographic contexts.

## Table of Contents

1. [Overview](#overview)
2. [Features](#features)
3. [Getting Started](#getting-started)
   - [Running in GitHub Codespaces](#running-in-github-codespaces)
   - [Setting Up Locally](#setting-up-locally)
4. [Interactive Demo](#interactive-demo)
5. [How It Works](#how-it-works)
6. [Controls](#controls)
7. [Notes on Cryptographic Use](#notes-on-cryptographic-use)
8. [License](#license)

---

## Overview

The Cryptographic Constraint Compressor is a hybrid algorithm that addresses the challenge of solving logical constraints and compressing the resulting solutions. It combines techniques from constraint solving and data compression to optimize for reduced entropy while maintaining correctness and consistency. This project provides:

- A Python implementation of the algorithm for in-depth exploration.
- A browser-based JavaScript demonstration with interactive controls and visualizations.

---

## Features

- **DPLL with CDCL**: Implements the Davis-Putnam-Logemann-Loveland (DPLL) algorithm enhanced with Conflict-Driven Clause Learning (CDCL).
- **Entropy-Driven Compression**: Optimizes solutions using entropy-based heuristics to produce compressed representations.
- **Interactive Visualization**: A browser-based demo visualizes the solving process and compression steps in real-time.
- **Full Python Implementation**: Explore the algorithm in depth using our Python tool in GitHub Codespaces or any local Python environment.

---

## Getting Started

### Running in GitHub Codespaces

Launch this project directly in GitHub Codespaces for an easy setup experience:

1. Click the button below to create a new Codespace for this project:

   [Launch on GitHub Codespaces](https://github.com/codespaces/new?template_repository=your-repo-link-here)

2. Wait for the setup to complete. The Python dependencies will automatically be installed.
3. Open the terminal in Codespaces and run the Python script:

   ```bash
   python main.py
   ```

4. Follow the prompts to add constraints, solve them, and compress the solution.

### Setting Up Locally

To run the Python version of the tool locally:

1. Clone the repository:

   ```bash
   git clone https://github.com/your-repo-link-here
   cd cryptographic-constraint-compressor
   ```

2. Set up a virtual environment:

   ```bash
   python -m venv venv
   source venv/bin/activate  # For Linux/macOS
   venv\Scripts\activate   # For Windows
   ```

3. Install the dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Run the Python script:

   ```bash
   python main.py
   ```

---

## Interactive Demo

The browser-based demo brings the algorithm to life with real-time interaction and visualization. To launch the demo:

1. Open the `index.html` file in any modern web browser.
2. Use the provided input fields and buttons to interact with the algorithm.
3. Visualize the solving and compression process on the canvas.

---

## How It Works

The hybrid algorithm operates in two main phases:

1. **Constraint Solving**:
   - The user inputs logical constraints in a simple syntax (e.g., `A OR NOT B`).
   - The DPLL algorithm with CDCL is used to solve the constraints, assigning truth values to variables.

2. **Compression**:
   - Once a solution is found, entropy-based heuristics are used to compress the solution into a compact representation.
   - The compression process computes symbol frequencies and entropy, optimizing for reduced size while maintaining correctness.

---

## Controls

The interactive demo includes the following controls:

- **Constraints Input** (`<input type='text'>`): Enter logical constraints in the text field. Example: `A OR NOT B`.
- **Solve Button** (`<button id='solve-button'>`): Solves the input constraints using the DPLL algorithm.
- **Compress Button** (`<button id='compress-button'>`): Compresses the solution using entropy-based heuristics.
- **Reset Button** (`<button id='reset-button'>`): Resets all inputs, outputs, and visualizations, returning the demo to its initial state.
- **Canvas Visualization** (`<canvas id='visualization-canvas'>`): Dynamically visualizes the solving and compression process.

---

## Notes on Cryptographic Use

This project is intended for educational and demonstration purposes only. The algorithm and its implementation should not be used for production-level cryptographic applications or for securing sensitive data. Always consult with professional cryptographers for real-world security needs.

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.