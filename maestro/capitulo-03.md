# Capítulo 3: Representación Espectral y Diagonalización del Generador de Dilaciones

## 3.1 El Operador Generador de Dilaciones
En el espacio de Hilbert $\mathcal{H}_0 = L^2((0,\infty), dx)$, introducimos el operador diferencial de primer orden asociado al generador infinitesimal de dilataciones con simetría vectorial en la recta real positiva.

### Definición 3.1 (Generador Infinitesimal de Dilaciones)
Definimos el operador lineal $H: \mathcal{D}(H) \subset \mathcal{H}_0 \to \mathcal{H}_0$ sobre el dominio denso $\mathcal{D}(H) = C_c^\infty(0,\infty)$ mediante la expresión diferencial:
$$(H \varphi)(x) := -i x \frac{d\varphi}{dx}(x) - \frac{i}{2} \varphi(x), \quad x \in (0,\infty).$$

---

## 3.2 Diagonalización Espectral por la Transformada de Mellin
Utilizando el isomorfismo unitario $\mathcal{M}_{1/2}: L^2((0,\infty), dx) \to L^2(\mathbb{R}, d\gamma)$ analizado en el Capítulo 2, caracterizamos la estructura espectral completa del operador $H$.

### Teorema 3.1 (Equivalencia Unitaria con el Operador de Multiplicación)
La clausura $\bar{H}$ del operador $H$ es un operador autoadjunto en $\mathcal{H}_0$. Además, $\bar{H}$ es unitariamente equivalente al operador de multiplicación por la variable real $\gamma$ en $L^2(\mathbb{R}, d\gamma)$, cumpliendo la identidad de conjugación operatorial:
$$\mathcal{M}_{1/2} H \mathcal{M}_{1/2}^{-1} = M_\gamma,$$
donde $(M_\gamma f)(\gamma) = \gamma f(\gamma)$ sobre el dominio $\mathcal{D}(M_\gamma) = \{ f \in L^2(\mathbb{R}) \mid \gamma f(\gamma) \in L^2(\mathbb{R}) \}$. En consecuencia, el espectro de $\bar{H}$ es puramente continuo y satisface $\sigma(\bar{H}) = \mathbb{R}$.

#### Demostración
Sea $\varphi \in C_c^\infty(0,\infty)$. Aplicando la definición de la transformada de Mellin ponderada $\mathcal{M}_{1/2}$ sobre el elemento $H\varphi \in \mathcal{H}_0$, obtenemos:
$$(\mathcal{M}_{1/2} (H\varphi))(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( -i x \varphi'(x) - \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} dx.$$
Utilizamos integración por partes sobre el primer sumando, notando que las condiciones de soporte compacto en $(0,\infty)$ anulan los términos de frontera:
$$-i \int_0^\infty x \varphi'(x) x^{-\frac{1}{2} + i \gamma} dx = -i \int_0^\infty \varphi'(x) x^{\frac{1}{2} + i \gamma} dx = i \left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} dx.$$
Sustituyendo este resultado en la transformada de Mellin:
$$(\mathcal{M}_{1/2} (H\varphi))(\gamma) = \frac{1}{\sqrt{2\pi}} \left[ i \left( \frac{1}{2} + i \gamma \right) - \frac{i}{2} \right] \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} dx = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Por tanto, $\mathcal{M}_{1/2} H \varphi = M_\gamma \mathcal{M}_{1/2} \varphi$ para todo $\varphi \in C_c^\infty(0,\infty)$. Dado que $\mathcal{M}_{1/2}$ es unitario y $M_\gamma$ es autoadjunto con espectro continuo $\mathbb{R}$, se deduce que la clausura $\bar{H} = \mathcal{M}_{1/2}^{-1} M_\gamma \mathcal{M}_{1/2}$ es autoadjunta y satisface $\sigma(\bar{H}) = \mathbb{R}$. ◼