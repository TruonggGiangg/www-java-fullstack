package fit.iuh.se.test;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class DashboardController {

    @GetMapping("/")
    public String showDashboard(Model model) {
        model.addAttribute("storeName", "Tường Vi");
        model.addAttribute("todayRevenue", 0);
        model.addAttribute("totalOrders", 0);
        model.addAttribute("soldQuantity", 0);
        return "dashboard"; // trỏ tới dashboard.html trong templates
    }
    @GetMapping("/products")
    public String showProducts() {
        return "products"; // trang Danh sách sản phẩm
    }
    @GetMapping("/customers")
    public String showCustomers() {
        return "customers";
    }
    @GetMapping("/reports")
    public String showReports() {
        return "analytics"; // mở analytics.html
    }
}