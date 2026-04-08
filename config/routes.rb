Rails.application.routes.draw do
  root "home#index"

  resource :session, only: %i[new create destroy]
  resource :registration, only: %i[new create]
  resources :passwords, param: :token

  resources :courses do
    resources :lessons, only: %i[index create destroy]
    resources :messages, only: %i[create]
    resource :favorite, only: %i[create destroy]
  end

  resources :lesson_descriptions, only: %i[create]

  get "about" => "about#index"

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check

  # Render dynamic PWA files from app/views/pwa/* (remember to link manifest in application.html.erb)
  # get "manifest" => "rails/pwa#manifest", as: :pwa_manifest
  # get "service-worker" => "rails/pwa#service_worker", as: :pwa_service_worker
end
