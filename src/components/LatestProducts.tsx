import { Box } from "@mui/material";
import { products } from "../dummyData/productsData";
import ProductCard from "./ProductCard";

export default function LatestProducts() {
	return (
		<Box
			display="flex"
			flexWrap="wrap"
			gap={2}
			justifyContent="space-between"
			alignItems={"center"}
			my={6}>
			{products.map((item) => (
				<ProductCard
					key={item.id}
					name={item.name}
					price={item.price}
				/>
			))}
		</Box>
	);
}
