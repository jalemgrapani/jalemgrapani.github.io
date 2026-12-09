<?php

// Routing
if (!isset($_GET['page'])) {
  header("Location: ?page=outlet");
  exit;
}

$page = $_GET['page'];
$folder = "pages";

// Whitelist
switch ($page) {
  case "outlet":
    $title = "JWatch Store";
    break;
  case "stores":
    $title = "Our Stores | JWatch Store";
    break;
  case "about":
    $title = "About Us | JWatch Store";
    break;
  case "contact":
    $title = "Contact Us | JWatch Store";
    break;
  case "cart":
    $title = "Cart | JWatch Store";
    break;
  case "tissot":
    $title = "Tissot | JWatch Store";
    $folder = "shared";
    break;
  case "coach":
    $title = "Coach | JWatch Store";
    $folder = "shared";
    break;
  case "alpina":
    $title = "Alpina | JWatch Store";
    $folder = "shared";
    break;
  default:
    header("Location: ?page=outlet");
    exit;
}

// Sidebar
$brandLinks = [
  "tissot" => "Tissot",
  "coach" => "Coach",
  "alpina" => "Alpina"
];

$infoLinks = [
  "outlet" => "Outlet",
  "stores" => "Our Stores",
  "about" => "About Us",
  "contact" => "Contact Us",
  "cart" => "Shopping Cart"
];

?>

<!doctype html>
<html lang="en">

<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="icon" type="image/svg+xml" href="assets/img/J.svg">
  <title><?php echo $title; ?></title>

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link
    href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700&family=Hanken+Grotesk:wght@400;500;600;700&display=swap"
    rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet"
    integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">

  <!-- Styles -->
  <link rel="stylesheet" href="assets/css/style.css">
  <link rel="stylesheet" href="assets/css/products.css">
  <?php if ($page == "outlet") { ?>
    <link rel="stylesheet" href="assets/css/outlet.css">
  <?php } ?>
  <?php if ($page === 'stores') { ?>
    <link rel="stylesheet" href="assets/css/stores.css">
  <?php } ?>
  <?php if ($page === 'about') { ?>
    <link rel="stylesheet" href="assets/css/about.css">
  <?php } ?>
  <?php if ($page === 'contact') { ?>
    <link rel="stylesheet" href="assets/css/contact.css">
  <?php } ?>
  <?php if ($page === 'cart') { ?>
    <link rel="stylesheet" href="assets/css/cart.css">
  <?php } ?>
</head>

<body>
  <div class="container-fluid page-wrap">
    <div class="row g-0 page-row">

      <!-- Sidebar -->
      <aside class="col-lg-3 col-xl-2 sidebar-col">
        <div class="sidebar-sticky">
          <div class="offcanvas-lg offcanvas-start sidebar-panel" tabindex="-1" id="sidebarMenu"
            aria-labelledby="sidebarTitle">
            <div class="offcanvas-header d-lg-none">
              <span class="visually-hidden" id="sidebarTitle">Menu</span>
              <button type="button" class="btn-close ms-auto" data-bs-dismiss="offcanvas" data-bs-target="#sidebarMenu"
                aria-label="Close"></button>
            </div>

            <div class="offcanvas-body">
            <div class="shop-brands-card">

              <!-- Logo -->
              <a href="?page=outlet" class="sidebar-brand">
                <img src="assets/img/J.svg" alt="JWatch Store logo" class="brand-logo">
                <span class="brand-name">JWatch Store</span>
              </a>

              <!-- Information -->
              <div class="sidebar-group">
                <div class="shop-brands-title">Information</div>
                <?php foreach ($infoLinks as $key => $label) { ?>
                  <a href="?page=<?php echo $key; ?>" class="shop-brand-link">
                    <div class="shopBrand d-flex align-items-center justify-content-between <?php if ($page == $key) { echo "active"; } ?>">
                      <span><?php echo $label; ?></span>
                      <?php if ($key == "cart") { ?>
                        <span id="cartCount" class="badge cart-badge">0</span>
                      <?php } ?>
                    </div>
                  </a>
                <?php } ?>
              </div>

              <!-- Brands -->
              <div class="sidebar-group">
                <div class="shop-brands-title">Shop by Brand</div>
                <?php foreach ($brandLinks as $key => $label) { ?>
                  <a href="?page=<?php echo $key; ?>" class="shop-brand-link">
                    <div class="shopBrand <?php if ($page == $key) { echo "active"; } ?>"><?php echo $label; ?></div>
                  </a>
                <?php } ?>
              </div>

            </div>
            </div>
          </div>
        </div>
      </aside>

      <!-- Main -->
      <main class="col-12 col-lg-9 col-xl-10 main-col">

        <!-- Mobile menu -->
        <div class="mobile-bar d-lg-none">
          <a href="?page=outlet" class="sidebar-brand">
            <img src="assets/img/J.svg" alt="JWatch Store logo" class="brand-logo">
            <span class="brand-name">JWatch Store</span>
          </a>
          <button class="btn mobile-toggle" type="button" data-bs-toggle="offcanvas" data-bs-target="#sidebarMenu"
            aria-controls="sidebarMenu" aria-label="Open menu">
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>

        <div class="content-card">
          <?php if ($folder == "shared") { ?>
            <h1 class="titles"><?php echo strtoupper($page); ?></h1>
          <?php } ?>

          <?php include($folder . "/" . $page . ".php"); ?>
        </div>
      </main>

    </div>
  </div>

  <!-- Modal -->
  <div class="modal fade" id="addedModal" tabindex="-1" aria-labelledby="addedModalLabel" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="modal-title h5" id="addedModalLabel">Added to Cart</h2>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <div id="addedModalText"></div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn btn-modal" data-bs-dismiss="modal">Continue Shopping</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Scripts -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/js/bootstrap.bundle.min.js"
    integrity="sha384-k6d4wzSIapyDyv1kpU366/PK5hCdSbCRGRCMv+eplOQJWyd1fbcAu9OCUj5zNLiq"
    crossorigin="anonymous"></script>
  <script src="assets/js/modal.js"></script>
  <?php if ($page == "cart") { ?>
    <script src="assets/js/cart.js"></script>
  <?php } ?>
</body>

</html>