import { Box, Skeleton, Typography } from "@mui/material";
import { categories } from "../dummyData/categoriesData";

export default function Categories() {
	return (
		<Box
			p={3}
			my={6}
			border={1}
			borderRadius={2}
			boxShadow={3}
			display="flex"
			alignItems="center"
			justifyContent="space-around"
			gap={2}>
			<Typography variant="h6" fontWeight={600}>
				Browse By <br />
				Categories :
			</Typography>

			{categories.map((item) => (
				<Box
					key={item.id}
					width={150}
					height={150}
					position="relative"
					display="flex"
					alignItems="center"
					justifyContent="center"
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
						width="100%"
						height="100%"
						sx={{ bgcolor: "gray", borderRadius: 2 }}
					/>

					<Typography
						position="absolute"
						zIndex={1}
						color="white"
						fontWeight={600}>
						{item.label}
					</Typography>
				</Box>
			))}
		</Box>
	);
}
