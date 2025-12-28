import { Box, Typography } from "@mui/material";
import heroImg from "../assets/Hero-img.webp";

export default function Hero() {
	return (
		<Box
			display={"flex"}
			alignItems={"center"}
			my={6}
			position="relative"
			width="100%"
			maxHeight={300}
			borderRadius={2}
			overflow="hidden"
			zIndex={1}
			boxShadow={10}
			sx={{
				"&::after": {
					content: '""',
					position: "absolute",
					left: 0,
					top: 0,
					borderTop: "400px solid black",
					borderRight: "400px solid transparent",
					zIndex: 2,
					opacity: 0.5,
				},
			}}>
			<Typography
				variant="h2"
				color="white"
				zIndex={3}
				fontWeight={800}
				position={"absolute"}
				left={100}
				letterSpacing={3}
				textTransform={"uppercase"}>
				Brand <br /> New <br />
				Shoes
			</Typography>
			<Typography
				variant="h2"
				color="white"
				zIndex={3}
				fontWeight={800}
				position={"absolute"}
				right={50}
				letterSpacing={3}
				textTransform={"uppercase"}>
				40% <br /> Off <br />
			</Typography>
			<Box
				component="img"
				src={heroImg}
				width="100%"
				height="300px"
				sx={{
					objectFit: "cover",
					display: "block",
				}}
			/>
		</Box>
	);
}
