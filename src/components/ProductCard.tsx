import { Box, Skeleton, Typography } from "@mui/material";

type ProductCardProps = {
	name: string;
	price: number;
};

export default function ProductCard({ name, price }: ProductCardProps) {
	return (
		<Box
			sx={{
				cursor: "pointer",
				transition: "transform 0.3s ease",
				":hover": {
					transform: "translateY(-5px)",
				},
			}}>
			<Skeleton
				variant="rectangular"
				animation={false}
				width={200}
				height={250}
				sx={{
					bgcolor: "gray",
				}}
			/>

			<Typography variant="body1" fontWeight={600} noWrap mt={1}>
				{name}
			</Typography>

			<Box
				display="flex"
				alignItems="center"
				gap={0.5}
				mb={1}
				color="primary.main">
				<Typography variant="body1" color="primary.main">
					${price}
				</Typography>
			</Box>
		</Box>
	);
}
