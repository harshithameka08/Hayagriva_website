$images = @{
    "hero.jpg" = "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    "about-1.jpg" = "https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    "about-3.jpg" = "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    "about-4.jpg" = "https://images.unsplash.com/photo-1504307651254-35680f356f58?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    "project-5.jpg" = "https://images.unsplash.com/photo-1590496734157-195982cb123e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    "project-6.jpg" = "https://images.unsplash.com/photo-1574362848149-11496d93a7c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    "client-1.jpg" = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    "client-2.jpg" = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    "client-3.jpg" = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
}

foreach ($key in $images.Keys) {
    $url = $images[$key]
    $dest = "public\images\$key"
    Write-Host "Downloading $key..."
    Invoke-WebRequest -Uri $url -OutFile $dest
}
Write-Host "Done."
