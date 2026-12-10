$(document).ready(function () {
	$('#filter button').click(function () {
		let tag = $(this).text();
		if (tag !== null) {
			document.location.href = "/index.html?tag=" + tag;
		}
	});
});