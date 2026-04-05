Typelizer.configure do |config|
  config.routes.enabled = true
  config.routes.exclude = [ /^\/rails/, /^\/up/, /action_mailbox/ ]
end
