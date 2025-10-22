// Function to update select color based on value
function updateSelectColor(select) {
  if (select.value === 'In Stock') {
    select.classList.add('in-stock');
    select.classList.remove('out-of-stock');
  } else if (select.value === 'Out of Stock') {
    select.classList.add('out-of-stock');
    select.classList.remove('in-stock');
  } else {
    select.classList.remove('in-stock', 'out-of-stock');
  }
}
// Initialize and add event listeners after DOM is loaded
window.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('select').forEach(select => {
    updateSelectColor(select);
    select.addEventListener('change', function() {
      updateSelectColor(this);
    });
  });
});
