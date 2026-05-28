$(document).ready(function() {
    function drawTable(size) {
        let table = $('<table></table>');
        
        for (let i = 1; i <= size; i++) {
            let row = $('<tr></tr>');
            for (let j = 1; j <= size; j++) {
                let product = i * j;
                let cell = $('<td></table>').text(product);
                if (product % 2 === 0) {
                    cell.addClass('even');
                }
                row.append(cell);
            }
            table.append(row);
        }
        
        $('#tableWrapper').empty().append(table);
    }
    
    $('#resetBtn').on('click', function() {
        $('#sizeInput').val(5);
        drawTable(5);
    });
    
    $('#sizeInput').on('input', function() {
        let size = parseInt($(this).val());
        if (size > 0) {
            drawTable(size);
        }
    });
    
    drawTable(5);
});