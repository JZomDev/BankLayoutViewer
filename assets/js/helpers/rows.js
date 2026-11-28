// Row moves for a layout { height, items: [{ x, y, id }] }. moveRow swaps row `row` with
// the row above (dir -1) or below (dir 1). The top row cannot move up; the bottom row
// moving down grows the layout by one row. Returns whether anything moved.
(function(){
  const DEFAULT_ROWS = 8;

  function moveRow(layout, row, dir){
    const target = row + dir;
    if(target < 0) return false;
    const height = Number(layout.height) || DEFAULT_ROWS;
    if(target >= height) layout.height = target + 1;
    (layout.items || []).forEach(it => {
      if(it.y === row) it.y = target;
      else if(it.y === target) it.y = row;
    });
    return true;
  }

  try{ window.moveRow = moveRow; }catch(e){}
  try{ module.exports = { moveRow }; }catch(e){}
})();
