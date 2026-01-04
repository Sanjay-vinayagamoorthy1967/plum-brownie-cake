let quantity = 1;
        let selectedSize = 'small';

        function increaseQty() {
            if (quantity < 99) {
                quantity++;
                document.getElementById('quantity').textContent = quantity;
            }
        }

        function decreaseQty() {
            if (quantity > 1) {
                quantity--;
                document.getElementById('quantity').textContent = quantity;
            }
        }

        function selectSize(button, size) {
            document.querySelectorAll('.size-btn').forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            selectedSize = size;
            
            const prices = {
                small: { current: 99, original: 149 },
                medium: { current: 179, original: 269 },
                large: { current: 329, original: 499 }
            };
            
            document.getElementById('currentPrice').textContent = prices[size].current;
            document.getElementById('originalPrice').textContent = `₹${prices[size].original}`;
        }

        function addToCart() {
            const successMsg = document.getElementById('successMsg');
            successMsg.classList.add('show');
            
            setTimeout(() => {
                successMsg.classList.remove('show');
            }, 4000);
        }