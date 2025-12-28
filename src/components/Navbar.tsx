import { Box, Button, Link } from "@mui/material";
import { theme } from "../theme";
import SearchIcon from "@mui/icons-material/Search";

export default function Navbar() {
	const navLinks = ["Home", "Products"];
	return (
		<>
			<Box
				display={"flex"}
				alignItems={"center"}
				justifyContent={"space-between"}
				my={2}>
				<Link
					underline="none"
					variant="h5"
					color={theme.palette.primary.main}
					fontWeight={700}
					letterSpacing={2}
					sx={{ cursor: "pointer" }}>
					MockCommerce
				</Link>
				<Box
					display={"flex"}
					alignItems={"center"}
					justifyContent={"space-between"}
					gap={5}>
					<Box display={"flex"} gap={2}>
						{navLinks.map((item, i) => (
							<Link
								underline="hover"
								key={i}
								sx={{
									cursor: "pointer",
									textUnderlineOffset: "6px",									
								}}
								variant="h6"
								fontWeight={600}>
								{item}
							</Link>
						))}
					</Box>
					<Button
						variant="contained"
						size="medium"
						startIcon={<SearchIcon />}
						sx={{
							textTransform: "none",
							color: "white",
							borderRadius: 2,
							px: 3,
						}}>
						Cart
					</Button>
				</Box>
			</Box>
		</>
	);
}
