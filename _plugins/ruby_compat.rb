# Compatibility shim for Liquid 4.0.3 (Jekyll 3.9) on Ruby >= 3.2 where Object#tainted? was removed.
# Ignored by GitHub Pages (--safe mode), used only for local builds.
unless Object.method_defined?(:tainted?)
  class Object
    def tainted?
      false
    end
  end
end
