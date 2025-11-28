# Pin npm packages by running ./bin/importmap

pin "application"
pin "@hotwired/turbo-rails", to: "turbo.min.js"
pin "@hotwired/stimulus", to: "stimulus.min.js"
pin "@hotwired/stimulus-loading", to: "stimulus-loading.js"
pin_all_from "app/javascript/controllers", under: "controllers"
pin "jquery",
  to: "https://ga.jspm.io/npm:jquery@3.6.0/dist/jquery.js",
  preload: true
pin "@popperjs/core",
  to: "https://ga.jspm.io/npm:@popperjs/core@2.11.5/lib/index.js"
pin "bootstrap", to: "bootstrap.bundle.min.js"
pin "@fortawesome/fontawesome-free",
  to: "https://ga.jspm.io/npm:@fortawesome/fontawesome-free@6.1.1/js/all.js"
