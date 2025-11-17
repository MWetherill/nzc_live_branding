class PagesController < ApplicationController
    def show
    case params[:page]
      when 'dashboard'
        render template: "pages/#{params[:page]}"
      end
  end
end
