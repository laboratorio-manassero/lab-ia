# Capítulo 3: El Generador de Dilataciones y su Diagonalización Espectral

## 3.1 El Operador Simétrico de Dilataciones
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, introducimos el operador diferencial de primer orden $D_0: \mathcal{D}(D_0) \subset L^2(J, dx) \to L^2(J, dx)$ con dominio denso inicial $\mathcal{D}(D_0) = C_c^\infty(J)$, definido explícitamente mediante la regla de asignación:
$$D_0 \varphi(x) := -i \left( x \frac{d\varphi}{dx}(x) + \frac{1}{2} \varphi(x) \right), \quad \varphi \in C_c^\infty(J).$$

### Teorema 3.1 (Diagonalización Espectral de $D_0$ mediante Mellin)
El operador $D_0$ es simétrico y esencialmente autoadjunto sobre $C_c^\infty(J)$. Además, bajo la transformada de Mellin ponderada $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$, el operador $D_0$ se diagonaliza unitariamente como el operador de multiplicación espectral por la variable real $\gamma$. Es decir, para toda $\varphi \in C_c^\infty(J)$ se satisface identicamente:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma), \quad \forall \gamma \in \mathbb{R}.$$

#### Demostración
Sean $\varphi, \psi \in C_c^\infty(J)$. Mediante integración por partes en el intervalo real positivo $(0, \infty)$, dado que el soporte de ambas funciones es compacto y estrictamente contenido dentro de $J$, los términos de frontera se anulan identicamente:
$$\langle D_0 \varphi, \psi \rangle_{L^2(J)} = \int_0^\infty -i \left( x \varphi'(x) + \frac{1}{2} \varphi(x) \right) \overline{\psi(x)} \, dx.$$
Integrando el término $x \varphi'(x) \overline{\psi(x)}$ por partes:
$$\int_0^\infty x \varphi'(x) \overline{\psi(x)} \, dx = -\int_0^\infty \varphi(x) \frac{d}{dx} \left( x \overline{\psi(x)} \right) dx = -\int_0^\infty \varphi(x) \left( \overline{\psi(x)} + x \overline{\psi'(x)} \right) dx.$$
Sustituyendo esta igualdad en la expresión del producto escalar:
$$\langle D_0 \varphi, \psi \rangle_{L^2(J)} = -i \left( -\int_0^\infty \varphi(x) \overline{\psi(x)} \, dx - \int_0^\infty x \varphi(x) \overline{\psi'(x)} \, dx \right) - \frac{i}{2} \int_0^\infty \varphi(x) \overline{\psi(x)} \, dx$$
$$= i \int_0^\infty x \varphi(x) \overline{\psi'(x)} \, dx + \frac{i}{2} \int_0^\infty \varphi(x) \overline{\psi(x)} \, dx = \int_0^\infty \varphi(x) \overline{\left( -i x \psi'(x) - \frac{i}{2} \psi(x) \right)} \, dx = \langle \varphi, D_0 \psi \rangle_{L^2(J)}.$$
Esto confirma que $D_0$ es un operador simétrico.

Para demostrar la diagonalización espectral, evaluamos $\mathcal{M}_{1/2}(D_0 \varphi)(\gamma)$ para $\varphi \in C_c^\infty(J)$:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty -i \left( x \varphi'(x) + \frac{1}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Integrando por partes la integral del término $\varphi'(x) x^{\frac{1}{2} + i \gamma}$:
$$\int_0^\infty x^{\frac{1}{2} + i \gamma} \varphi'(x) \, dx = - \left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Sustituyendo esto directamente en la transformación de Mellin:
$$(\mathcal{M}_{1/2} D_0 \varphi)(\gamma) = \frac{-i}{\sqrt{2\pi}} \left[ -\left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx + \frac{1}{2} \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx \right]$$
$$= \frac{-i}{\sqrt{2\pi}} \left( -i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma).$$
Puesto que el operador de multiplicación por la variable real $\gamma$ es autoadjunto sobre su dominio maximal en $L^2(\mathbb{R}, d\gamma)$ y $\mathcal{M}_{1/2}$ es una isometría unitaria, se deduce que la clausura $D = \overline{D_0}$ es un operador autoadjunto con espectro puramente continuo $\sigma(D) = \mathbb{R}$. ◼