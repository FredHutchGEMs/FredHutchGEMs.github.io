function renderPills(data, type, row, meta) {
  if (type === 'display' && data) {
    return data.split(', ').map(function(item) {
      return '<span style="display:inline-block; padding:2px 8px; margin:2px; background:#e9ecef; border:1px solid #ced4da; border-radius:4px; font-size:0.85em;">' + item + '</span>';
    }).join(' ');
  }
  return data;
}
