# Capítulo 3: Operador de Dilatación e Invariancia Espectral en la Línea Crítica

## 3.1 Generador Infinitesimal de Dilataciones
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, introducimos el operador diferencial simétrico de primer orden $D_0: C_c^\infty(J) \subset L^2(J, dx) \to L^2(J, dx)$, que representa el generador infinitesimal del grupo de dilataciones invariantes en la medida de Haar:
$$D_0 \varphi(x) := i \left( x \frac{d\varphi}{dx}(x) + \frac{1}{2} \varphi(x) \right), \quad \varphi \in C_c^\infty(J).$$

### Teorema 3.1 (Diagonalización Espectral mediante Mellin)
El operador $D_0$ es esencialmente autoadjunto en $L^2(J, dx)$. Su clausura $D = \overline{D_0}$ satisface $\sigma(D) = \mathbb{R}$ con espectro puramente continuo, y la transformada de Mellin $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ actúa como el operador de diagonalización espectral:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma), \quad \forall \gamma \in \mathbb{R}, \; \forall \varphi \in C_c^\infty(J).$$

#### Demostración
Sea $\varphi \in C_c^\infty(J)$. Aplicando la definición de $\mathcal{M}_{1/2}$ al término diferencial $x \varphi'(x)$:
$$\int_0^\infty x \frac{d\varphi}{dx}(x) x^{-\frac{1}{2} + i \gamma} \, dx = \int_0^\infty \frac{d\varphi}{dx}(x) x^{\frac{1}{2} + i \gamma} \, dx.$$
Integrando por partes sobre $J$, dado que $\operatorname{supp}(\varphi) \subset (0, \infty)$ elimina los términos de frontera:
$$\int_0^\infty \frac{d\varphi}{dx}(x) x^{\frac{1}{2} + i \gamma} \, dx = -\left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Multiplicando por la constante imaginaria $i$ del operador $D_0$:
$$i \int_0^\infty x \frac{d\varphi}{dx}(x) x^{-\frac{1}{2} + i \gamma} \, dx = \left( \gamma - \frac{i}{2} \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Evaluando la transformada completa $(\mathcal{M}_{1/2} D_0 \varphi)(\gamma)$, sumamos el término de escala $\frac{i}{2} \varphi(x)$:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \left[ \left( \gamma - \frac{i}{2} \right) + \frac{i}{2} \right] \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Puesto que $\mathcal{M}_{1/2}$ es unitario y $M_\gamma f(\gamma) = \gamma f(\gamma)$ es autoadjunto sobre $L^2(\mathbb{R}, d\gamma)$, se deduce que $D = \mathcal{M}_{1/2}^* M_\gamma \mathcal{M}_{1/2}$ es autoadjunto con $\sigma(D) = \mathbb{R}$. ◼