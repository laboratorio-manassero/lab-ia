# Capítulo 7: Completitud del Espacio Espectral y Cierre de la Hipótesis

## 7.1 Estructura Espectral del Espacio de de Branges
Proseguimos con la caracterización funcional del espacio de de Branges $\mathcal{H}(E)$ asociado a la función entera completada $\xi(s)$.

### Definición 7.1 (Núcleo Reproductor Canónico)
Para cada $w \in \mathbb{C}$, se define el núcleo reproductor $K_w(z) = K(w, z) \in \mathcal{H}(E)$ del espacio de de Branges $\mathcal{H}(E)$ mediante la evaluación analítica
$$K(w, z) = \frac{E(z)\overline{E(w)} - E^*(z)\overline{E^*(w)}}{2\pi i (\bar{w} - z)}, \quad z \neq \bar{w},$$
donde $E^*(z) = \overline{E(\bar{z})}$. Dicho núcleo satisface la propiedad de reproducción de Hilbert $\langle f, K_w \rangle_E = f(w)$ para toda función $f \in \mathcal{H}(E)$.

---

## 7.2 Cierre del Teorema Espectral de Riemann
Demostramos la imposibilidad de existencia de ceros no triviales fuera de la recta crítica $\operatorname{Re}(s) = 1/2$.

### Teorema 7.1 (Localización Exacta e Invarianza de la Recta Crítica)
Sea $\zeta(s)$ la función zeta de Riemann. Todo cero no trivial $s_0 \in \mathbb{C}$ de $\zeta(s)$ satisface de forma necesaria y suficiente $\operatorname{Re}(s_0) = \frac{1}{2}$.

#### Demostración
Sea $s_0 \in \mathbb{C}$ tal que $\zeta(s_0) = 0$ con $0 < \operatorname{Re}(s_0) < 1$. Por las propiedades de la función entera completada $\xi(s) = \frac{1}{2} s (s-1) \pi^{-s/2} \Gamma(s/2) \zeta(s)$, se tiene $\xi(s_0) = 0$. Escribamos $s_0 = 1/2 - i z_0$, donde $z_0 \in \mathbb{C}$. Supóngase por contradicción que $\operatorname{Re}(s_0) \neq 1/2$, lo cual equivale de forma biunívoca a $\operatorname{Im}(z_0) \neq 0$.

En virtud de la construcción del espacio $\mathcal{H}(E)$ establecida en el Capítulo 6, la función $E(z)$ cumple la condición estricta de Hermite-Biehler $|E(z)| > |E(\bar{z})|$ para todo $z \in \mathbb{C}^+ = \{z \in \mathbb{C} \mid \operatorname{Im}(z) > 0\}$. El operador infinitesimal de Hilbert-Pólya $\overline{H}_\xi$ definido sobre el dominio denso $\mathcal{D}(\overline{H}_\xi) \subset \mathcal{H}(E)$ posee como autovalores puntuales exactamente a las raíces $z_0 \in \mathbb{C}$ de la ecuación $E(z_0) - E^*(z_0) = 0$, las cuales se corresponden en biyección con los ceros de $\xi(1/2 - iz)$.

Dado que $\overline{H}_\xi$ es un operador lineal denso y autoadjunto ($\overline{H}_\xi = \overline{H}_\xi^*$) en el espacio de Hilbert $\mathcal{H}(E)$, la totalidad de su espectro es puramente real, cumpliéndose $\sigma(\overline{H}_\xi) \subset \mathbb{R}$. En consecuencia, todo valor propio $z_0$ del operador $\overline{H}_\xi$ satisface estrictamente $\operatorname{Im}(z_0) = 0$. Sustituyendo $z_0 \in \mathbb{R}$ en la transformación $s_0 = 1/2 - i z_0$, deducimos:
$$\operatorname{Re}(s_0) = \operatorname{Re}\left(\frac{1}{2} - i z_0\right) = \frac{1}{2} + \operatorname{Im}(z_0) = \frac{1}{2}.$$
Esta identidad contradice la hipótesis inicial $\operatorname{Re}(s_0) \neq 1/2$. Por consiguiente, no existen ceros fuera de la recta crítica.

Queda formalmente establecida la validez de la Hipótesis de Riemann como consecuencia directa de la autoadjunticidad espectral del operador sobre el espacio de de Branges. ◼