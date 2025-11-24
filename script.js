 let rows = 3, cols = 3;
        
        function createMatrix() {
            rows = parseInt(document.getElementById('rows').value);
            cols = parseInt(document.getElementById('cols').value);
            
            const container = document.getElementById('matrixContainer');
            const grid = document.createElement('div');
            grid.className = 'matrix-grid';
            grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
            
            for (let i = 0; i < rows * cols; i++) {
                const input = document.createElement('input');
                input.type = 'number';
                input.value = '0';
                input.step = '0.1';
                grid.appendChild(input);
            }
            
            container.innerHTML = '';
            container.appendChild(grid);
            clearResult();
        }
        
        function getMatrixValues() {
            const inputs = document.querySelectorAll('.matrix-grid input');
            const matrix = [];
            
            for (let i = 0; i < rows; i++) {
                matrix[i] = [];
                for (let j = 0; j < cols; j++) {
                    matrix[i][j] = parseFloat(inputs[i * cols + j].value) || 0;
                }
            }
            return matrix;
        }
        
        function displayMatrix(matrix, title) {
            const result = document.getElementById('result');
            let html = `<div class="result"><h3>${title}</h3><div class="result-value">`;
            
            html += '<table style="margin: auto;">';
            for (let i = 0; i < matrix.length; i++) {
                html += '<tr>';
                for (let j = 0; j < matrix[i].length; j++) {
                    html += `<td style="padding: 5px 15px; text-align: center;">${matrix[i][j].toFixed(3)}</td>`;
                }
                html += '</tr>';
            }
            html += '</table></div></div>';
            result.innerHTML = html;
        }
        
        function showResult(title, value) {
            const result = document.getElementById('result');
            result.innerHTML = `<div class="result"><h3>${title}</h3><div class="result-value">${value}</div></div>`;
        }
        
        function showError(message) {
            const result = document.getElementById('result');
            result.innerHTML = `<div class="result error"><h3>Error</h3><div class="result-value">${message}</div></div>`;
        }
        
        function clearResult() {
            document.getElementById('result').innerHTML = '';
        }
        
        function fillRandom() {
            const inputs = document.querySelectorAll('.matrix-grid input');
            inputs.forEach(input => {
                input.value = Math.floor(Math.random() * 20 - 10);
            });
        }
        
        function clearMatrix() {
            const inputs = document.querySelectorAll('.matrix-grid input');
            inputs.forEach(input => input.value = '0');
            clearResult();
        }
        
        function calculateDeterminant() {
            if (rows !== cols) {
                showError('Determinant requires a square matrix!');
                return;
            }
            
            const matrix = getMatrixValues();
            const det = determinant(matrix);
            showResult('Determinant', det.toFixed(6));
        }
        
        function determinant(matrix) {
            const n = matrix.length;
            
            if (n === 1) return matrix[0][0];
            if (n === 2) return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
            
            let det = 0;
            for (let j = 0; j < n; j++) {
                det += matrix[0][j] * cofactor(matrix, 0, j);
            }
            return det;
        }
        
        function cofactor(matrix, row, col) {
            return Math.pow(-1, row + col) * determinant(minor(matrix, row, col));
        }
        
        function minor(matrix, row, col) {
            return matrix
                .filter((_, i) => i !== row)
                .map(r => r.filter((_, j) => j !== col));
        }
        
        function calculateTrace() {
            if (rows !== cols) {
                showError('Trace requires a square matrix!');
                return;
            }
            
            const matrix = getMatrixValues();
            let trace = 0;
            for (let i = 0; i < rows; i++) {
                trace += matrix[i][i];
            }
            showResult('Trace', trace.toFixed(6));
        }
        
        function transposeMatrix() {
            const matrix = getMatrixValues();
            const transposed = [];
            
            for (let j = 0; j < cols; j++) {
                transposed[j] = [];
                for (let i = 0; i < rows; i++) {
                    transposed[j][i] = matrix[i][j];
                }
            }
            
            displayMatrix(transposed, 'Transposed Matrix');
        }
        
        function calculateInverse() {
            if (rows !== cols) {
                showError('Inverse requires a square matrix!');
                return;
            }
            
            const matrix = getMatrixValues();
            const det = determinant(matrix);
            
            if (Math.abs(det) < 1e-10) {
                showError('Matrix is singular (determinant = 0), inverse does not exist!');
                return;
            }
            
            const n = rows;
            const inverse = [];
            
            for (let i = 0; i < n; i++) {
                inverse[i] = [];
                for (let j = 0; j < n; j++) {
                    inverse[i][j] = cofactor(matrix, j, i) / det;
                }
            }
            
            displayMatrix(inverse, 'Inverse Matrix');
        }
        
        function multiplyByScalar() {
            const scalar = prompt('Enter scalar value:');
            if (scalar === null) return;
            
            const s = parseFloat(scalar);
            if (isNaN(s)) {
                showError('Invalid scalar value!');
                return;
            }
            
            const matrix = getMatrixValues();
            const result = matrix.map(row => row.map(val => val * s));
            
            displayMatrix(result, `Matrix × ${s}`);
        }
        
        // Initialize
        createMatrix();