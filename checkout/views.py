from django.shortcuts import render


def checkout(request):
	"""Display the checkout page."""
	return render(request, 'checkout.html')


def success(request):
	"""Display the order confirmation page."""
	return render(request, 'success.html')
