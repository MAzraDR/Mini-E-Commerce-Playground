import { Box, Typography } from "@mui/material";

export default function Footer() {
	return (
		<Box position={"relative"} bottom={0} width={"100%"} boxShadow={20} py={2}>
			<Typography variant="body1" textAlign={"center"} color="primary.main" fontWeight={700} letterSpacing={2}>
				MockCommerce 2025
			</Typography>
		</Box>
	);
}
