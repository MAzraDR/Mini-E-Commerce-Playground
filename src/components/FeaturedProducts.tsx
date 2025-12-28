import { Box, Typography } from "@mui/material";
import ProductCard from "./ProductCard";

import { products } from "../dummyData/productsData";

export default function FeaturedProducts() {
	return (
		<Box my={6}>
			<Typography variant="h4" fontWeight={600} mb={2}>
				Featured Products
			</Typography>
			<Box display={"flex"} gap={2} justifyContent={"space-between"}>
				{products
					.filter((item) => item.featured)
					.slice(0, 5)
					.map((item) => (
						<ProductCard
							key={item.id}
							name={item.name}
							price={item.price}
						/>
					))}			
			</Box>
		</Box>
	);
}
