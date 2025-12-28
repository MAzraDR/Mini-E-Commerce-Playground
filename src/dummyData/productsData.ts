export type Products = {
	id: string;
	name: string;
	price: number;
	stock: number;
	category: string;
	image: string;
	featured: boolean;
	description: string;
};

export const products: Products[] = [
	{
		id: "p-001",
		name: "Classic White T-Shirt",
		price: 149,
		stock: 12,
		category: "apparel",
		image: "/images/white-tshirt.jpg",
		featured: true,
		description: "Minimalist cotton t-shirt with a relaxed fit.",
	},
	{
		id: "p-002",
		name: "Slim Fit Denim Jeans",
		price: 399,
		stock: 8,
		category: "apparel",
		image: "/images/denim-jeans.jpg",
		featured: true,
		description: "Dark blue denim with modern slim cut.",
	},
	{
		id: "p-003",
		name: "Leather Wallet",
		price: 249,
		stock: 15,
		category: "accessories",
		image: "/images/leather-wallet.jpg",
		featured: true,
		description: "Genuine leather wallet with multiple compartments.",
	},
	{
		id: "p-004",
		name: "Running Sneakers",
		price: 699,
		stock: 6,
		category: "footwear",
		image: "/images/sneakers.jpg",
		featured: true,
		description: "Lightweight sneakers designed for daily runs.",
	},
	{
		id: "p-005",
		name: "Smart Watch Series S",
		price: 1299,
		stock: 5,
		category: "electronics",
		image: "/images/smartwatch.jpg",
		featured: true,
		description: "Track your fitness and notifications seamlessly.",
	},
	{
		id: "p-006",
		name: "Samsung Smart Tv",
		price: 2300,
		stock: 2,
		category: "electronics",
		image: "/images/smartTv.jpg",
		featured: false,
		description: "Watch your favorite show with this new Samsung TV.",
	},
];
