local fs = require("@std/fs")

local Lynx = require("@lynx/lynx")

local app = Lynx.new()

-- Serves /static/style.css, /static/logo.png, etc. automatically
app:static("/static", "static")

-- Root page: just one line
app:get("/", function(c)
	return c:html(fs.readFileToString("static/index.html"))
end)

-- This is the endpoint your fetch() hits
app:post("/classify", function(c)
	local body = c.req:json() -- parses the JSON body into a Luau table
	local review = body.review

	if not review or review == "" then
		return c:json({ error = "No review provided" }, 400)
	end

	-- Your classification logic here
	local label = "Positive" -- placeholder

	return c:json({ label = label })
end)

app:serve()
