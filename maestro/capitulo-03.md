# Capítulo 3: El Generador Infinitesimal de Dilaciones y su Diagonalización Espectral

## 3.1 El Operador de Dilación y su Representación
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, consideramos el operador diferencial de primer orden de dilación $A_0: \mathcal{D}(A_0) \subset L^2(J, dx) \to L^2(J, dx)$ con dominio denso $\mathcal{D}(A_0) = C_c^\infty(J)$, definido explícitamente por la expresión:
$$(A_0 \varphi)(x) := -i \left( x \frac{d\varphi}{dx}(x) + \frac{1}{2} \varphi(x) \right), \quad \varphi \in C_c^\infty(J).$$

Este operador representa el generador infinitesimal del grupo uniparamétrico de dilataciones unitarias en el espacio funcional $L^2(J, dx)$.

---

## 3.2 Diagonalización Espectral por la Transformada de Mellin
Estudiamos la estructura del operador $A_0$ bajo el isomorfismo unitario $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ introducido en el Capítulo 2.

### Teorema 3.1 (Autoadjunticidad y Espectro Puramente Continuo)
La clausura $A = \overline{A_0}$ con dominio $\mathcal{D}(A) = \{ \varphi \in L^2(J, dx) \mid \mathcal{M}_{1/2} \varphi \in \mathcal{D}(M_\gamma) \}$, donde $M_\gamma$ es el operador de multiplicación por la variable independiente $\gamma$ en $L^2(\mathbb{R}, d\gamma)$, es un operador autoadjunto sobre $L^2(J, dx)$. El espectro de $A$ es puramente continuo y satisface $\sigma(A) = \mathbb{R}$.

#### Demostración
Sea $\varphi \in C_c^\infty(J)$. Aplicando la transformada de Mellin ponderada $\mathcal{M}_{1/2} = \mathcal{F} \circ W$:
$$(\mathcal{M}_{1/2} A_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( -i x \varphi'(x) - \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$

Efectuando integración por partes sobre el primer sumando de la integral, observamos que los términos de frontera se anulan debido al soporte compacto de la función $\varphi$:
$$-i \int_0^\infty \varphi'(x) x^{\frac{1}{2} + i \gamma} \, dx = i \left( \frac{1}{2} + i \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i \gamma} \, dx = \left( \frac{i}{2} - \gamma \right) \sqrt{2\pi} (\mathcal{M}_{1/2} \varphi)(\gamma).$$

Sumando el término $-\frac{i}{2} (\mathcal{M}_{1/2} \varphi)(\gamma)$, obtenemos la simplificación algebraica exacta:
$$(\mathcal{M}_{1/2} A_0 \varphi)(\gamma) = \left( \frac{i}{2} - \gamma \right) (\mathcal{M}_{1/2} \varphi)(\gamma) - \frac{i}{2} (\mathcal{M}_{1/2} \varphi)(\gamma) = \gamma (\mathcal{M}_{1/2} \varphi)(\gamma).$$

Por tanto, el operador transformado $\mathcal{M}_{1/2} A_0 \mathcal{M}_{1/2}^*$ coincide sobre el conjunto denso $\mathcal{F}(C_c^\infty(\mathbb{R}))$ con el operador de multiplicación $M_\gamma$. Puesto que $M_\gamma$ con dominio maximal $\mathcal{D}(M_\gamma) = \{ \psi \in L^2(\mathbb{R}) \mid \gamma \psi(\gamma) \in L^2(\mathbb{R}) \}$ es autoadjunto en $L^2(\mathbb{R}, d\gamma)$, y $\mathcal{M}_{1/2}$ es unitario, la clausura $A = \mathcal{M}_{1/2}^* M_\gamma \mathcal{M}_{1/2}$ es un operador autoadjunto. Finalmente, dado que el rango esencial de la función real $\gamma \mapsto \gamma$ es todo el eje real $\mathbb{R}$ sin valores propios discretos, el espectro es puramente continuo y satisface $\sigma(A) = \mathbb{R}$. ◼